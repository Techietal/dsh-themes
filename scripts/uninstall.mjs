#!/usr/bin/env node
/**
 * Remove theme plugins installed by this repo from a local DSH profile
 * without touching cordis.patch.yml or unrelated plugins.
 *
 * Usage:
 *   node scripts/uninstall.mjs [--profile web] [--dsh-home ~/.dsh] [--all] [--dry-run]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const SWITCHER_PLUGIN = "dsh-local-theme-switcher";
const THEME_PLUGINS = [
  "dsh-local-blossom-theme",
  "dsh-local-claude-theme",
  "dsh-local-doom-theme",
  "dsh-local-sakura-theme",
  "dsh-local-winter-theme",
];
const ALL_PLUGINS = [SWITCHER_PLUGIN, ...THEME_PLUGINS];

function parseArgs(argv) {
  const opts = {
    profile: "web",
    dshHome: process.env.DSH_HOME || path.join(os.homedir(), ".dsh"),
    all: false,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--all") {
      opts.all = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--profile" && argv[i + 1]) {
      opts.profile = argv[++i];
    } else if (arg === "--dsh-home" && argv[i + 1]) {
      opts.dshHome = path.resolve(argv[++i]);
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(1);
    }
  }
  return opts;
}

function removePathIfExists(target) {
  try {
    fs.lstatSync(target);
    fs.rmSync(target, { recursive: true, force: true });
    return true;
  } catch (err) {
    if (err.code === "ENOENT") return false;
    throw err;
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const profileDir = path.join(opts.dshHome, "profiles", opts.profile);
  const pkgPath = path.join(profileDir, "package.json");

  if (!fs.existsSync(pkgPath)) {
    console.error(`DSH profile manifest not found at: ${pkgPath}`);
    process.exit(1);
  }

  const targets = opts.all ? ALL_PLUGINS : [SWITCHER_PLUGIN];
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

  if (pkg.dependencies) {
    for (const name of targets) {
      delete pkg.dependencies[name];
    }
  }
  if (pkg.dsh?.profile?.bundles && Array.isArray(pkg.dsh.profile.bundles)) {
    pkg.dsh.profile.bundles = pkg.dsh.profile.bundles.filter(
      (b) => !targets.includes(b)
    );
  }

  if (opts.dryRun) {
    console.log(`[dry-run] Would remove from ${profileDir}: ${targets.join(", ")}`);
    console.log(
      `[dry-run] Remaining bundles: ${JSON.stringify(pkg.dsh?.profile?.bundles ?? [])}`
    );
    return;
  }

  for (const name of targets) {
    removePathIfExists(path.join(profileDir, "node_modules", name));
    removePathIfExists(path.join(profileDir, "plugins", name));
  }

  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf8");
  console.log(`Removed ${targets.join(", ")} from ${profileDir}`);
  console.log(
    "Next step: restart `dsh web` or hard-refresh the browser (Cmd+Shift+R)."
  );
}

main();
