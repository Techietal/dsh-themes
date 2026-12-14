# dsh-local-claude-theme

A local dsh Web GUI theme plugin: a warm, Claude-inspired look — cream
surfaces, warm near-black text, terracotta accent, serif markdown headings.
It restacks one token override layer on whichever built-in theme is active
(`light` or `dark`), so nothing in the installed `dsh` package is patched and
an upgrade of `@deepseek-ai/dsh` cannot clobber it.

## How it works

- The host half (`lib/index.js`) is an empty plugin; it exists so the Loader
  has a row named `dsh-local-claude-theme`.
- The browser half (`lib/client.js`) calls
  `ctx.theme.overrideTokens(source, tokens)` inside `ctx.effect`, for the
  plugin's lifetime, so unload and HMR remove the layer again.
- `cordis.patch.yml` inserts the plugin's own row, and the profile's
  `dsh.profile.bundles` selects this bundle.
- A small plugin-owned stylesheet gives markdown headings a serif face. It is
  scoped to `[class*="markdown"]` and is removed with the plugin.

## The palette

Three scheme-invariant ramps carry the bulk of it, so aliases the layer does
not name still land warm:

| Ramp | Was | Now |
|---|---|---|
| `--dsw-static-neutral-bluish-*` | cool grey surfaces/labels | warm cream/charcoal (`#faf9f5` … `#141413`) |
| `--dsw-static-neutral-*` | cool greys (inline code, scrollbars) | warm greys |
| `--dsw-static-deepseek-*` | DeepSeek blue accent | terracotta (`#d97757`, hover `#c15f3c`) |

`ALIASES` then pins the structure the ramps cannot express: cream page under
white cards, per-mode text/border/selection values, terracotta primary buttons
and focus ring, warm code blocks and bubbles, warm overlays and menus.

## Retuning

- Colors: edit `RAMPS` / `ALIASES` in `lib/client.js`.
- Heading serif: edit `SERIF` (used both as `--dsw-font-family-brand` and in the
  heading stylesheet).
- The file is served by revision and HMR stat-polls plugin bundles, so an open
  page picks changes up without a restart.

## Removing it

Remove `dsh-local-claude-theme` from `dsh.profile.bundles` and from
`dependencies` in `../package.json`, then delete this directory and the
`../node_modules/dsh-local-claude-theme` symlink.
