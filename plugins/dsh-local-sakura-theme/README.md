# dsh-local-sakura-theme — Sakura Meadow

A bright light theme for the DeepSeek Harness (`dsh`) Web GUI, in the
spirit of an endless flower field under a wide sky: soft drifting
clouds, a cream-and-blue meadow rolling along the bottom of the
window, and pink leaves falling gently from cherry branches in the
top corners.

## The non-obstruction rule

Falling leaves never cross the chat. The scenery and the falling-leaf
canvas sit behind the app (`z-index: 0`, app root `z-index: 1`), and
every surface that carries letters — chat bubbles, the composer, code
blocks, menus — is near-opaque white. Leaves drift through the sky and
the margins, and settle among the meadow flowers.

Leaves also gather on the boxes themselves, without ever spoiling
readability: a leaf that crosses the top edge of a chat bubble, the
composer, or a code block may come to rest just above that ledge, its
tip touching the border and its body in the margin above the box,
joining a few others (up to four per box, smaller and softer than
falling leaves) before fading and drifting on. A ledge with another
box close above it collects nothing, so a resting leaf can never cover
the box above either. Boxes are discovered by their rounded,
near-opaque surfaces, so bubbles, text boxes and code blocks all
collect leaves; a resting leaf follows its box as the page scrolls.

## Features

- **Pink leaves from the trees**: leaves spawn from the two top-corner
  cherry branches, sway and flip on a gentle left-to-right breeze, and
  come to rest at their own depth in the meadow before fading.
- **Meadow scenery**: soft blurred clouds, a sun halo, a flower field
  after the reference painting: a concave horizon, a cream far field
  dense with tiny blossoms melting into a blue near field carpeted
  with small white flowers and stemmed poppies, fading to white at
  the bottom, with horizon haze and a soft white corner vignette.
- **Light palette**: white surfaces, deep navy text, sakura-pink
  actions and sky-blue links. Both colour modes stay light; the dark
  preference deepens the sky a touch toward twilight.
- **Clean lifecycle**: tokens, styles, scenery, canvas and listeners
  are torn down on unload/HMR. Animation pauses when the tab is hidden
  and honours `prefers-reduced-motion` with a static frame.

## Activating it

In `~/.dsh/profiles/web/package.json`, put `"dsh-local-sakura-theme"`
in `dsh.profile.bundles` in place of the current theme, and keep it in
`dependencies` as `link:./plugins/dsh-local-sakura-theme`. To switch
back, restore the previous bundle name (a backup is saved at
`package.json.before-sakura-plugin` when Jarvis installs it).

## Retuning

- Leaf count, speed and colours: `makeLeaf`, `seedLeaves` and
  `LEAF_FILLS` in `lib/client.js`.
- Leaves gathering on boxes: `collectBoxes` (which surfaces count as
  boxes), `tryLandOnBox` (landing chance, per-box cap, rest time) in
  `lib/client.js`.
- Where leaves fall from: the `BRANCHES` zones in `lib/client.js`.
- Meadow and clouds: `meadowSVG` and `cloudSVG` in `lib/client.js`.
- Colours: `RAMPS` / `ALIASES` in `lib/client.js`.

## Removing it

Remove `dsh-local-sakura-theme` from `dsh.profile.bundles` and from
`dependencies` in `../package.json`, then delete this directory and the
`../node_modules/dsh-local-sakura-theme` copy.
