#!/usr/bin/env node
/**
 * Install the DSH theme switcher (or a single standalone theme) into a local
 * DeepSeek Harness (dsh) profile without touching cordis.patch.yml.
 *
 * Usage:
 *   node scripts/install.mjs [options]
 *
 * Options:
 *   --profile <name>     DSH profile name (default: web)
 *   --dsh-home <path>    DSH home directory (default: $DSH_HOME or ~/.dsh)
 *   --theme <plugin>     Install one standalone theme instead of dsh-local-theme-switcher
 *   --link               Symlink into ~/.dsh instead of copying (for live dev)
 *   --rebuild            Rebuild dsh-local-theme-switcher/lib/client.js first
 *   --dry-run            Print planned changes without modifying files
 *   --help               Show this help message
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const PLUGINS_SRC_DIR = path.join(REPO_ROOT, "plugins");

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
    theme: SWITCHER_PLUGIN,
    link: false,
    rebuild: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg === "--link") {
      opts.link = true;
    } else if (arg === "--rebuild") {
      opts.rebuild = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--profile" && argv[i + 1]) {
      opts.profile = argv[++i];
    } else if (arg === "--dsh-home" && argv[i + 1]) {
      opts.dshHome = path.resolve(argv[++i]);
    } else if (arg === "--theme" && argv[i + 1]) {
      opts.theme = argv[++i];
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
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      [
        "Usage: node scripts/install.mjs [options]",
        "",
        "Options:",
        "  --profile <name>   DSH profile to update (default: web)",
        "  --dsh-home <path>  DSH home directory (default: $DSH_HOME or ~/.dsh)",
        "  --theme <plugin>   Standalone theme plugin name (default: dsh-local-theme-switcher)",
        "  --link             Symlink plugin from this repo instead of copying",
        "  --rebuild          Run build.py to re-bundle themes before installing",
        "  --dry-run          Preview changes without writing to disk",
        "",
        `Available plugins: ${ALL_PLUGINS.join(", ")}`,
      ].join("\n")
    );
    return;
  }

  if (!ALL_PLUGINS.includes(opts.theme)) {
    console.error(
      `Unknown plugin "${opts.theme}". Available: ${ALL_PLUGINS.join(", ")}`
    );
    process.exit(1);
  }

  const profileDir = path.join(opts.dshHome, "profiles", opts.profile);
  const pkgPath = path.join(profileDir, "package.json");
  if (!fs.existsSync(pkgPath)) {
    console.error(
      `DSH profile manifest not found at: ${pkgPath}\n` +
        `Run "dsh ${opts.profile}" once to initialize the profile, or pass --dsh-home / --profile.`
    );
    process.exit(1);
  }

  if (opts.rebuild && opts.theme === SWITCHER_PLUGIN) {
    const buildScript = path.join(
      PLUGINS_SRC_DIR,
      SWITCHER_PLUGIN,
      "scripts",
      "build.py"
    );
    if (opts.dryRun) {
      console.log(`[dry-run] Would run: python3 ${buildScript}`);
    } else {
      execFileSync("python3", [buildScript], { stdio: "inherit" });
    }
  }

  const srcPluginDir = path.join(PLUGINS_SRC_DIR, opts.theme);
  const destPluginsDir = path.join(profileDir, "plugins");
  const destPluginPath = path.join(destPluginsDir, opts.theme);
  const destNodeModulesDir = path.join(profileDir, "node_modules");
  const destModuleLink = path.join(destNodeModulesDir, opts.theme);
  const relModuleTarget = path.join("..", "plugins", opts.theme);

  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  pkg.dependencies = pkg.dependencies || {};
  pkg.dsh = pkg.dsh || {};
  pkg.dsh.profile = pkg.dsh.profile || {};
  const existingBundles = Array.isArray(pkg.dsh.profile.bundles)
    ? [...pkg.dsh.profile.bundles]
    : [];

  // Avoid conflicting theme bundles while preserving all non-theme bundles.
  const cleanedBundles = existingBundles.filter(
    (b) => !ALL_PLUGINS.includes(b)
  );
  cleanedBundles.push(opts.theme);
  pkg.dsh.profile.bundles = cleanedBundles;
  pkg.dependencies[opts.theme] = `link:./plugins/${opts.theme}`;

  const mode = opts.link ? "symlink" : "copy";
  if (opts.dryRun) {
    console.log(`[dry-run] Profile: ${profileDir}`);
    console.log(`[dry-run] Mode:    ${mode}`);
    console.log(`[dry-run] Plugin:  ${srcPluginDir} -> ${destPluginPath}`);
    console.log(
      `[dry-run] Link:    ${destModuleLink} -> ${relModuleTarget}`
    );
    console.log(
      `[dry-run] Bundles: ${JSON.stringify(pkg.dsh.profile.bundles)}`
    );
    return;
  }

  fs.mkdirSync(destPluginsDir, { recursive: true });
  fs.mkdirSync(destNodeModulesDir, { recursive: true });

  removePathIfExists(destPluginPath);
  if (opts.link) {
    fs.symlinkSync(srcPluginDir, destPluginPath, "dir");
  } else {
    fs.cpSync(srcPluginDir, destPluginPath, { recursive: true });
  }

  removePathIfExists(destModuleLink);
  fs.symlinkSync(relModuleTarget, destModuleLink, "dir");

  const backupPath = path.join(
    profileDir,
    "package.json.before-dsh-themes"
  );
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(pkgPath, backupPath);
  }

  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf8");

  console.log(`Installed "${opts.theme}" (${mode}) into ${profileDir}`);
  console.log(`Active bundles: ${pkg.dsh.profile.bundles.join(", ")}`);
  console.log(
    "Next step: restart `dsh web` or hard-refresh the browser (Cmd+Shift+R)."
  );
}

main();
