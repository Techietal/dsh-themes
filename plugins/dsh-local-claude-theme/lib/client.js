// Local warm, Claude-inspired theme — browser half.
//
// Restacks one token override layer over the active built-in light/dark theme
// with ctx.theme.overrideTokens(): warm gray surfaces, a genuinely visible
// orange accent, and a serif face for chat prose and headings. The host half
// (lib/index.js) is an empty plugin that only gives the Loader a row.
//
// Two findings drive the values below:
//   1. Orange must clear WCAG AA as *text*, not just as a fill. On the cream
//      page (#f7f7f5) the brand orange only reached 2.91:1 — the reason it read
//      as "not completely visible". Text roles now use #b8501f (4.66:1) and
//      #9c4416 (6.02:1); fills keep the brighter terracotta.
//   2. The chat prose root is a hashed CSS-module class with no stable
//      "markdown" substring, so prose is styled through the markdown *font
//      tokens* the theme sheet already defines, not through a class selector.
window.__ModuleLoader__.load({
	id: "dsh-local-claude-theme",
	factory: () => {
		var module = { exports: {} };
		var exports = module.exports;

		/** Layer identity: one override layer per source, restacked on re-registration. */
		const SOURCE = "dsh-local-claude-theme";

		/** Repeat one value into the { light, dark } pair the override contract requires. */
		const both = (value) => ({ light: value, dark: value });

		/**
		 * Scheme-invariant ramps, warmed. These are the tokens the palettes are
		 * built from, so every alias this layer does not name still lands warm:
		 * `neutral-bluish-*` is surfaces and labels, `neutral-*` is inline code,
		 * scrollbars and idle states, `deepseek-*` is the accent.
		 */
		const RAMPS = {
			"neutral-bluish": {
				"00": "#ffffff",
				50: "#f7f7f5",
				60: "#f2f2ef",
				75: "#ececea",
				100: "#e6e6e3",
				150: "#dededa",
				200: "#d5d5d1",
				300: "#c4c4c0",
				400: "#a3a39e",
				500: "#8b8b86",
				600: "#73736e",
				700: "#54544f",
				750: "#454541",
				800: "#373733",
				850: "#2d2d2a",
				875: "#262623",
				900: "#1f1f1c",
				950: "#181816",
				1000: "#121210"
			},
			neutral: {
				"00": "#ffffff",
				50: "#f7f7f5",
				100: "#f2f2ef",
				150: "#ececea",
				200: "#e6e6e3",
				250: "#dcdcd8",
				300: "#d0d0cc",
				400: "#a3a39e",
				500: "#8b8b86",
				550: "#6f6f6a",
				600: "#5c5c57",
				700: "#454541",
				800: "#373733",
				850: "#2d2d2a",
				900: "#1f1f1c",
				1000: "#121210"
			},
			deepseek: {
				50: "#fdf3ec",
				100: "#fbe3d6",
				200: "#f7c8af",
				300: "#f0a67f",
				400: "#e07a4a",
				450: "#d97757",
				500: "#b8501f",
				600: "#9c4416",
				"700-delete": "#8a3c13",
				800: "#43291c",
				900: "#2a1a12"
			}
		};

		/**
		 * Structure the ramps cannot express: a saturated accent on primary
		 * actions and focus, a flat page under white cards, and per-mode
		 * selection, link and code fills.
		 */
		const ALIASES = {
			// Surfaces
			"--dsw-alias-bg-base": { light: "#f7f7f5", dark: "#1f1f1c" },
			"--dsw-alias-bg-layer-1": { light: "#ffffff", dark: "#272724" },
			"--dsw-alias-bg-layer-2": { light: "#ffffff", dark: "#31312e" },
			"--dsw-alias-bg-layer-3": { light: "#f7f7f5", dark: "#3b3b37" },
			"--dsw-alias-bg-document-preview": { light: "#e6e6e3", dark: "#1f1f1c" },
			"--dsw-alias-bg-module-platform": { light: "#f2f2ef", dark: "#31312e" },
			"--dsw-alias-bg-multi-select": { light: "#f2f2ef", dark: "#3b3b37" },
			"--dsw-alias-bg-overlay": { light: "#dededa", dark: "#454541" },
			"--dsw-alias-bg-skeleton": { light: "#1212100f", dark: "#ffffff14" },
			"--dsw-alias-bg-mask-drop": { light: "#ffffffb3", dark: "#2b2b28b3" },
			"--dsw-alias-bg-document-selection": {
				light: "color-mix(in srgb, #e07a4a 30%, transparent)",
				dark: "color-mix(in srgb, #f0a884 32%, transparent)"
			},
			"--dsw-alias-menu-surface-fill": { light: "#f7f7f594", dark: "#2d2d2a94" },
			"--dsw-alias-menu-group-header-fill": { light: "#f7f7f5f0", dark: "#272724f0" },
			"--dsw-specific-input-major": { light: "#ffffff", dark: "#31312e" },
			"--dsw-specific-login-input": { light: "#f7f7f5", dark: "#1f1f1c" },
			"--dsw-specific-selector": { light: "#f2f2ef", dark: "#31312e" },
			"--dsw-specific-tip": { light: "#ececea", dark: "#31312e" },
			"--dsw-specific-sidebar-fill": { light: "#f2f2ef", dark: "#181816" },
			"--dsw-specific-sidebar-nav-item-active": { light: "#e6e6e3", dark: "#454541" },
			"--dsw-specific-sidebar-nav-item-active-accent": { light: "#e6e6e3", dark: "#4a4a45" },
			"--dsw-specific-sidebar-nav-item-hover": { light: "#ececea", dark: "#2d2d2a" },
			"--dsw-specific-bubble": { light: "#ececea", dark: "#31312e" },
			"--dsw-specific-bubble-highlight": { light: "#e0e0dc", dark: "#3b3b37" },
			"--dsw-alias-toast-bg": { light: "#373733", dark: "#373733" },
			"--dsw-alias-tooltip-bg": { light: "#2d2d2a", dark: "#2d2d2a" },
			"--dsw-alias-switch-thumb": { light: "#ffffff", dark: "#a3a39e" },
			// Borders
			"--dsw-alias-border-l1": { light: "#1212100d", dark: "#ffffff14" },
			"--dsw-alias-border-l2": { light: "#1212101a", dark: "#ffffff1f" },
			"--dsw-alias-border-l2-darkmode-thin": { light: "#1212101a", dark: "#ffffff1f" },
			"--dsw-alias-border-l3": { light: "#12121024", dark: "#ffffff2e" },
			"--dsw-alias-border-l4": { light: "#12121033", dark: "#ffffff3d" },
			// Text
			"--dsw-alias-label-primary": { light: "#22221f", dark: "#f2f2ef" },
			"--dsw-alias-label-secondary": { light: "#55554f", dark: "#c4c4c0" },
			"--dsw-alias-label-tertiary": { light: "#73736e", dark: "#8b8b86" },
			"--dsw-alias-label-caption": { light: "#a3a39e", dark: "#73736e" },
			"--dsw-alias-label-dimmed": { light: "#d5d5d1", dark: "#454541" },
			"--dsw-alias-label-primary-bluish": { light: "#3a3a36", dark: "#f2f2ef" },
			"--dsw-alias-label-deep-diving": { light: "#9c4416", dark: "#f0a67f" },
			"--dsw-alias-label-deep-diving-shimmer": {
				light: "color-mix(in srgb, #d97757 45%, transparent)",
				dark: "color-mix(in srgb, #f0a884 55%, transparent)"
			},
			// Accent — text roles deepened to clear WCAG AA on cream
			"--dsw-alias-brand-primary": { light: "#b8501f", dark: "#e88a5f" },
			"--dsw-alias-brand-primary-new-colorprimary-new-color": { light: "#b8501f", dark: "#e88a5f" },
			"--dsw-alias-link": { light: "#a8481c", dark: "#f0a884" },
			"--dsw-alias-state-business-primary": { light: "#b8501f", dark: "#e88a5f" },
			"--dsw-alias-state-business-tertiary": { light: "#fbe3d6", dark: "#43291c" },
			"--dsw-alias-button-primary-fill": { light: "#bc5730", dark: "#d97757" },
			"--dsw-alias-button-primary-hover": { light: "#a8481c", dark: "#e88a5f" },
			"--dsw-alias-button-primary-dimmed": { light: "#fbe3d6", dark: "#43291c" },
			"--dsw-alias-button-info-fill": { light: "#bc5730", dark: "#d97757" },
			"--dsw-alias-button-info-hover": { light: "#a8481c", dark: "#e88a5f" },
			// Buttons and interaction
			"--dsw-alias-button-elevated-fill": { light: "#ffffff", dark: "#31312e" },
			"--dsw-alias-button-floating-fill": { light: "#ffffff", dark: "#31312e" },
			"--dsw-alias-button-floating-hover": { light: "#ececea", dark: "#3b3b37" },
			"--dsw-alias-button-ghost-active-fill": { light: "#e6e6e3", dark: "#454541" },
			"--dsw-alias-button-ghost-active-hover": { light: "#dededa", dark: "#54544f" },
			"--dsw-alias-button-ghost-active-border": { light: "#a3a39e", dark: "#6f6f6a" },
			"--dsw-alias-button-contrast-fill": { light: "#55554f", dark: "#f7f7f5" },
			"--dsw-alias-button-tool-bar-fill": both("#45454180"),
			"--dsw-alias-button-tool-bar-hover": both("#45454199"),
			"--dsw-alias-button-tool-bar-fill-invisible": both("#1f1f1c5c"),
			"--dsw-alias-interactive-bg-hover": { light: "#1212100f", dark: "#ffffff14" },
			"--dsw-alias-interactive-bg-active": { light: "#1212101a", dark: "#ffffff24" },
			"--dsw-alias-interactive-bg-hover-accent": { light: "#d9775724", dark: "#e88a5f29" },
			"--dsw-alias-interactive-bg-hover-solid": { light: "#ececea", dark: "#3b3b37" },
			// Markdown and code
			"--dsw-alias-markdown-code-block": { light: "#ececea", dark: "#272724" },
			"--dsw-alias-markdown-code-block-banner": { light: "#f2f2ef", dark: "#1f1f1c" },
			"--dsw-alias-markdown-inline-code": { light: "#ececea", dark: "#31312e" },
			"--dsw-alias-markdown-citation": { light: "#e6e6e3", dark: "#3b3b37" },
			"--dsw-alias-markdown-tag": { light: "#ececea", dark: "#3b3b37" },
			"--dsw-alias-markdown-placeholder": { light: "#f2f2ef", dark: "#31312e" },
			"--dsw-alias-markdown-code-segment-unselected": { light: "#ececea", dark: "#272724" },
			"--dsw-alias-markdown-code-segment-selected": { light: "#ffffff", dark: "#3b3b37" }
		};

		/**
		 * Type. Claude sets prose and headings in a serif and its interface in a
		 * grotesque. A font missing on this machine falls through to the next
		 * name, so the serif degrades to Iowan Old Style or Charter and the
		 * grotesque to the system UI face.
		 */
		const PROSE_SERIF = [
			"Copernicus", "Tiempos Text", "Tiempos Headline", "Iowan Old Style",
			"Charter", "Athelas", "New York", "Palatino", "Palatino Linotype",
			"Baskerville", "Hoefler Text", "Georgia", "ui-serif", "serif"
		].join(", ");
		const UI_SANS = [
			"Styrene B", "Styrene A", "-apple-system", "BlinkMacSystemFont",
			"Helvetica Neue", "Helvetica", "Arial", "sans-serif"
		].join(", ");
		const CODE_FONT = [
			"Styrene B", "Anthropic Mono", "SF Mono", "SFMono-Regular", "ui-monospace",
			"Menlo", "Monaco", "Consolas", "Liberation Mono", "monospace"
		].join(", ");

		/**
		 * The markdown sheet defines its typography as font *shorthands* that
		 * already embed their size and line-height, so each one is rebuilt here
		 * with only the family swapped: prose and headings turn serif, code
		 * stays monospace, and the user's font-size setting is preserved because
		 * every size token is carried through untouched.
		 */
		const MARKDOWN_FONTS = {
			"--dsw-font-markdown-base": `var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-base-strong": `600 var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-base-italic": `italic var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-base-strong-italic": `italic 600 var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-h1": `500 calc(21px + var(--dsh-content-font-delta)) / calc(30px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-h2": `500 calc(19px + var(--dsh-content-font-delta)) / calc(28px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-h3": `500 calc(18px + var(--dsh-content-font-delta)) / calc(26px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-h4": `600 var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta)) ${PROSE_SERIF}`,
			"--dsw-font-markdown-table": `var(--dsh-content-font-size-secondary,13px)/calc(22px + var(--dsh-content-font-delta-secondary,0px)) ${UI_SANS}`,
			"--dsw-font-markdown-table-head": `500 var(--dsh-content-font-size-secondary,13px)/calc(22px + var(--dsh-content-font-delta-secondary,0px)) ${UI_SANS}`,
			"--dsw-font-markdown-small": `12px/20px ${UI_SANS}`,
			"--dsw-font-markdown-small-strong": `600 12px/20px ${UI_SANS}`,
			"--dsw-font-markdown-small-italic": `italic 12px/20px ${UI_SANS}`,
			"--dsw-font-markdown-small-strong-italic": `italic 600 12px/20px ${UI_SANS}`,
			"--dsw-font-markdown-code": `calc(12px + var(--dsh-code-font-delta)) / calc(19px + var(--dsh-code-font-delta)) ${CODE_FONT}`,
			"--dsw-font-markdown-code-block": `var(--dsh-code-font-size,11px) / calc(19px + var(--dsh-code-font-delta)) ${CODE_FONT}`,
			"--dsw-font-markdown-code-block-small": `var(--dsh-code-font-size,11px) / calc(16px + var(--dsh-code-font-delta)) ${CODE_FONT}`
		};

		/** Every token this layer restacks, as { light, dark } pairs. */
		function overrides() {
			const tokens = { ...ALIASES };
			for (const [name, value] of Object.entries(MARKDOWN_FONTS)) tokens[name] = both(value);
			// Deliberately NOT overridden:
			//   --dsw-font-family      is var(--dsh-font-family-text)  — your text font
			//   --ds-font-family-code  is var(--dsh-font-family-code)  — your code font
			//   --dsw-font-family-brand is the "Montserrat" wordmark
			// The markdown shorthands above already carry the serif and monospace
			// stacks, so prose changes without clobbering any font preference.
			for (const [family, steps] of Object.entries(RAMPS))
				for (const [step, value] of Object.entries(steps)) tokens[`--dsw-static-${family}-${step}`] = both(value);
			return tokens;
		}

		/**
		 * Claude's own scale proportions, applied through the markdown shorthands'
		 * size components. Weight is trimmed from 700 to 500 because the serif
		 * reads heavier than the sans it replaces; sizes and line-heights are the
		 * originals, so the text-size setting still scales the page.
		 */
		function apply(ctx) {
			ctx.effect(() => ctx.theme.overrideTokens(SOURCE, overrides()));
		}

		exports.apply = apply;
		exports.inject = ["theme"];
		return module.exports;
	}
});
