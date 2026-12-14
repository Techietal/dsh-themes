# dsh-local-blossom-theme

Animated twilight cherry-blossom theme for the DeepSeek Harness (`dsh`) Web GUI, with pink leaves and notched sakura petals falling continuously from swaying trees wherever they sit in the viewport — strictly masked around chat text, message bubbles, code blocks, composer, and popovers.

## Highlights

- **Live Tree-Canopy Spawning**: Leaves spawn directly from the live `getBoundingClientRect()` bounds of every `[data-blossom-canopy="1"]` tree crown and overhanging bough (top corners, left/right weeping cherry trees, and horizon trees), adapting automatically to any window size.
- **Strict Non-Obstruction of Chat Letters & Boxes**:
  - Both the scenery (`#dsh-blossom-scene`) and the leaf canvas (`#dsh-blossom-leaves`) render behind `#root` (`z-index: 0` vs `z-index: 1`).
  - A live `MutationObserver` + `destination-out` rounded-rect exclusion pass erases any falling leaf that enters chat message blocks, paragraphs/lists, code blocks, composer boxes, cards, or floating popovers/menus.
  - Bottom composer + status-bar dock masking (`[data-dsh-blossom-dock="1"]`) prevents scrolled chat text from bleeding behind the composer or status bar.
- **Animated Effects**: Gently swaying SVG tree boughs, 3D-tumbling pink leaves & notched petals with realistic wind gusts and breeze deflection around UI boxes, soft background bokeh blossoms, and `prefers-reduced-motion` / tab-visibility support.

## Switching Themes

In `~/.dsh/profiles/web/package.json`, swap `"dsh-local-blossom-theme"` with `"dsh-local-winter-theme"` or `"dsh-local-claude-theme"` in `dsh.profile.bundles`, then hard-refresh (`Cmd + Shift + R`).
