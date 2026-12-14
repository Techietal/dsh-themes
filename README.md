# DSH Themes

Custom Web GUI themes and an in-app **Settings** theme switcher for DeepSeek Harness (`dsh`).

## Included Themes

All five themes are bundled into `dsh-local-theme-switcher` so you can switch between them (plus the stock Default theme) directly from DSH Settings:

- **Doctor Doom** (`dsh-local-doom-theme`)
- **Cherry Blossom** (`dsh-local-blossom-theme`)
- **Sakura Meadow** (`dsh-local-sakura-theme`)
- **Winter Night** (`dsh-local-winter-theme`)
- **Claude Warm** (`dsh-local-claude-theme`)

## Quick Install

Make sure you have run `dsh web` at least once so `~/.dsh/profiles/web/package.json` exists, then run:

```bash
node scripts/install.mjs
```

This copies `dsh-local-theme-switcher` into `~/.dsh/profiles/web/plugins/`, links it into `node_modules/`, backs up `package.json`, and adds the bundle to `dsh.profile.bundles`. Your personal `cordis.patch.yml` (models, providers, and other overrides) is never modified.

After installing, restart `dsh web` or hard-refresh the browser (`Cmd+Shift+R`).

### Useful Options

```bash
# Preview changes without modifying ~/.dsh
node scripts/install.mjs --dry-run

# Symlink instead of copying (edits in this repo apply live)
node scripts/install.mjs --link

# Rebuild the combined switcher bundle after editing any individual theme, then install
node scripts/install.mjs --rebuild

# Install a single standalone theme instead of the switcher
node scripts/install.mjs --theme dsh-local-sakura-theme

# Target a custom DSH_HOME or profile
node scripts/install.mjs --dsh-home ~/.dsh --profile web
```

## Editing or Adding a Theme

1. Edit any theme under `plugins/dsh-local-<name>-theme/lib/client.js` (or add a new theme folder and register it in `plugins/dsh-local-theme-switcher/scripts/build.py` and `lib/switcher-core.js`).
2. Rebuild the combined switcher bundle:
   ```bash
   npm run build
   ```
3. Re-run `node scripts/install.mjs` (not needed if you installed with `--link`).

## Uninstall

```bash
# Remove the theme switcher
node scripts/uninstall.mjs

# Remove the switcher and all standalone theme plugins from this repo
node scripts/uninstall.mjs --all
```
