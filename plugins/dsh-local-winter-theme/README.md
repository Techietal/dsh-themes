# dsh-local-winter-theme

Midnight winter night theme for the DeepSeek Harness (`dsh`) Web GUI, inspired by Perch Terminal's snowy winter theme.

## Features
- **Continuous multi-layer snowfall** (`requestAnimationFrame` canvas with soft bokeh flakes, crisp rotating 6-pointed ice crystals, organic wind drift, and automatic pause when the tab is hidden).
- **Moonlit night scenery backdrop**: deep midnight-blue sky gradient, twinkling stars, glowing full moon, translucent hanging icicles at the top edges, and a layered snowy pine-tree horizon with a cozy lit cabin at the bottom.
- **Frosted dark glass UI**: translucent navy surfaces, icy hairline borders, crisp snow-white typography, moonlit blue links, and warm hearth-amber accents.
- **Clean lifecycle**: all tokens, styles, SVG layers, and animation loops are torn down cleanly on plugin unload/HMR.

## Switching back to the Claude theme
In `~/.dsh/profiles/web/package.json`, replace `"dsh-local-winter-theme"` with `"dsh-local-claude-theme"` inside `dsh.profile.bundles` (a backup is saved at `package.json.before-winter-plugin`).
