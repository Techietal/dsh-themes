// Local midnight winter theme with continuous snowfall & snow accumulation — browser half.
//
// Inspired by Perch Terminal's snowy winter night theme:
//   - Deep midnight-blue night sky, glowing full moon, hanging icicles,
//     and layered snowy pine hills with a cozy lit cabin.
//   - Continuous multi-layer snowfall rendered on a fixed pointer-events:none
//     canvas (soft bokeh flakes + rotating 6-branch crystalline snowflakes).
//   - Real-time snow accumulation on visible UI ledges (composer, cards,
//     code blocks, dialogs, and bottom snowbank) with smooth pillowy drifts,
//     delicate frost-crystal corner filigree, and gentle cursor snow-brushing.
//   - Translucent frosted-glass UI tokens with crisp snow-white typography,
//     moonlit ice-blue links, and warm hearth-amber primary actions.
window.__ModuleLoader__.load({
	id: "dsh-local-winter-theme",
	factory: () => {
		var module = { exports: {} };
		var exports = module.exports;

		const SOURCE = "dsh-local-winter-theme";
		const both = (value) => ({ light: value, dark: value });

		const RAMPS = {
			"neutral-bluish": {
				"00": "#f8fbff",
				50: "#edf4fb",
				60: "#e4eef8",
				75: "#d9e6f3",
				100: "#ccdcef",
				150: "#bcd0e8",
				200: "#a6bfd9",
				300: "#8aa5c4",
				400: "#6f89aa",
				500: "#576f8f",
				600: "#405573",
				700: "#2b3d59",
				750: "#22324c",
				800: "#1a2840",
				850: "#142036",
				875: "#101b2e",
				900: "#0c1526",
				950: "#080f1c",
				1000: "#050a14"
			},
			neutral: {
				"00": "#f8fbff",
				50: "#edf4fb",
				100: "#e4eef8",
				150: "#d9e6f3",
				200: "#ccdcef",
				250: "#b8cde3",
				300: "#9fb7d3",
				400: "#7e98b8",
				500: "#607898",
				550: "#4c6280",
				600: "#3a4e6b",
				700: "#25354f",
				800: "#1a2840",
				850: "#131f34",
				900: "#0c1526",
				1000: "#060b14"
			},
			// Warm hearth-amber ramp (matching the glowing cabin & warm UI accents)
			deepseek: {
				50: "#fef5eb",
				100: "#fce5cc",
				200: "#f8cc9e",
				300: "#f1b06d",
				400: "#e89848",
				450: "#dc8433",
				500: "#c46d22",
				600: "#a65716",
				"700-delete": "#8b4610",
				800: "#3f2614",
				900: "#26160b"
			}
		};

		const ALIASES = {
			// Translucent frosted surfaces in dark mode so the moonlit winter sky
			// and snowy horizon remain softly visible behind the workspace.
			"--dsw-alias-bg-base": { light: "rgba(234, 243, 251, 0.72)", dark: "rgba(8, 15, 28, 0.42)" },
			"--dsw-alias-bg-layer-1": { light: "rgba(247, 251, 255, 0.84)", dark: "rgba(13, 22, 39, 0.78)" },
			"--dsw-alias-bg-layer-2": { light: "rgba(255, 255, 255, 0.90)", dark: "rgba(18, 30, 52, 0.84)" },
			"--dsw-alias-bg-layer-3": { light: "rgba(232, 242, 252, 0.92)", dark: "rgba(24, 39, 67, 0.88)" },
			"--dsw-alias-bg-document-preview": { light: "rgba(226, 237, 248, 0.88)", dark: "rgba(11, 19, 34, 0.84)" },
			"--dsw-alias-bg-module-platform": { light: "rgba(236, 244, 252, 0.86)", dark: "rgba(15, 26, 46, 0.80)" },
			"--dsw-alias-bg-multi-select": { light: "rgba(225, 238, 250, 0.90)", dark: "rgba(24, 40, 68, 0.88)" },
			"--dsw-alias-bg-overlay": { light: "rgba(214, 230, 246, 0.92)", dark: "rgba(28, 45, 76, 0.90)" },
			"--dsw-alias-bg-skeleton": { light: "rgba(20, 42, 74, 0.08)", dark: "rgba(186, 218, 255, 0.09)" },
			"--dsw-alias-bg-mask-drop": { light: "rgba(234, 243, 251, 0.75)", dark: "rgba(6, 12, 24, 0.72)" },
			"--dsw-alias-bg-document-selection": {
				light: "color-mix(in srgb, #4b8fd4 26%, transparent)",
				dark: "color-mix(in srgb, #7ec4ff 28%, transparent)"
			},
			"--dsw-alias-menu-surface-fill": { light: "rgba(246, 251, 255, 0.95)", dark: "rgba(14, 24, 43, 0.97)" },
			"--dsw-alias-menu-group-header-fill": { light: "rgba(238, 246, 253, 0.97)", dark: "rgba(12, 21, 38, 0.98)" },
			"--dsw-specific-input-major": { light: "rgba(255, 255, 255, 0.96)", dark: "rgba(11, 19, 34, 0.97)" },
			"--dsw-specific-login-input": { light: "rgba(245, 250, 255, 0.90)", dark: "rgba(11, 19, 34, 0.85)" },
			"--dsw-specific-selector": { light: "rgba(236, 244, 252, 0.88)", dark: "rgba(17, 29, 50, 0.84)" },
			"--dsw-specific-tip": { light: "rgba(232, 242, 252, 0.92)", dark: "rgba(18, 31, 54, 0.88)" },
			"--dsw-specific-sidebar-fill": { light: "rgba(232, 242, 252, 0.78)", dark: "rgba(7, 13, 25, 0.72)" },
			"--dsw-specific-sidebar-nav-item-active": { light: "rgba(205, 224, 244, 0.85)", dark: "rgba(33, 53, 88, 0.78)" },
			"--dsw-specific-sidebar-nav-item-active-accent": { light: "rgba(196, 218, 242, 0.90)", dark: "rgba(40, 63, 102, 0.84)" },
			"--dsw-specific-sidebar-nav-item-hover": { light: "rgba(218, 233, 248, 0.72)", dark: "rgba(25, 41, 70, 0.65)" },
			"--dsw-specific-bubble": { light: "rgba(232, 242, 252, 0.88)", dark: "rgba(19, 32, 56, 0.82)" },
			"--dsw-specific-bubble-highlight": { light: "rgba(218, 234, 249, 0.92)", dark: "rgba(28, 46, 78, 0.88)" },
			"--dsw-alias-toast-bg": { light: "rgba(16, 28, 48, 0.95)", dark: "rgba(18, 31, 54, 0.96)" },
			"--dsw-alias-tooltip-bg": { light: "rgba(15, 26, 45, 0.95)", dark: "rgba(15, 26, 46, 0.96)" },
			"--dsw-alias-switch-thumb": { light: "#ffffff", dark: "#eef5ff" },

			// Frosty hairline borders
			"--dsw-alias-border-l1": { light: "rgba(26, 56, 96, 0.10)", dark: "rgba(186, 218, 255, 0.12)" },
			"--dsw-alias-border-l2": { light: "rgba(26, 56, 96, 0.16)", dark: "rgba(186, 218, 255, 0.20)" },
			"--dsw-alias-border-l2-darkmode-thin": { light: "rgba(26, 56, 96, 0.16)", dark: "rgba(186, 218, 255, 0.20)" },
			"--dsw-alias-border-l3": { light: "rgba(26, 56, 96, 0.24)", dark: "rgba(198, 226, 255, 0.28)" },
			"--dsw-alias-border-l4": { light: "rgba(26, 56, 96, 0.34)", dark: "rgba(214, 236, 255, 0.38)" },

			// Snow-white & moonlit-silver text (boosted contrast for placeholders & status bar)
			"--dsw-alias-label-primary": { light: "#112238", dark: "#f2f7ff" },
			"--dsw-alias-label-secondary": { light: "#385070", dark: "#cadcf2" },
			"--dsw-alias-label-tertiary": { light: "#5c7596", dark: "#a4bcdb" },
			"--dsw-alias-label-caption": { light: "#7d96b8", dark: "#90accf" },
			"--dsw-alias-label-dimmed": { light: "#b5cae0", dark: "#6480a6" },
			"--dsw-alias-label-primary-bluish": { light: "#1a3352", dark: "#e6f1ff" },
			"--dsw-alias-label-deep-diving": { light: "#a65716", dark: "#f2b26e" },
			"--dsw-alias-label-deep-diving-shimmer": {
				light: "color-mix(in srgb, #dc8433 45%, transparent)",
				dark: "color-mix(in srgb, #f2b26e 55%, transparent)"
			},

			// Warm hearth-amber accents + moonlit ice-blue links
			"--dsw-alias-brand-primary": { light: "#b85f1b", dark: "#e89c4d" },
			"--dsw-alias-brand-primary-new-colorprimary-new-color": { light: "#b85f1b", dark: "#e89c4d" },
			"--dsw-alias-link": { light: "#1a5fa8", dark: "#86cbff" },
			"--dsw-alias-state-business-primary": { light: "#b85f1b", dark: "#e89c4d" },
			"--dsw-alias-state-business-tertiary": { light: "#fce5cc", dark: "rgba(232, 156, 77, 0.16)" },
			"--dsw-alias-button-primary-fill": { light: "#b55d1a", dark: "#c26a21" },
			"--dsw-alias-button-primary-hover": { light: "#9c4d12", dark: "#d67a2b" },
			"--dsw-alias-button-primary-dimmed": { light: "#fce5cc", dark: "rgba(194, 106, 33, 0.25)" },
			"--dsw-alias-button-info-fill": { light: "#246cb8", dark: "#2d74be" },
			"--dsw-alias-button-info-hover": { light: "#1b5899", dark: "#3a84d1" },

			// Buttons & interaction states
			"--dsw-alias-button-elevated-fill": { light: "rgba(255, 255, 255, 0.90)", dark: "rgba(22, 36, 62, 0.86)" },
			"--dsw-alias-button-floating-fill": { light: "rgba(255, 255, 255, 0.92)", dark: "rgba(22, 36, 62, 0.88)" },
			"--dsw-alias-button-floating-hover": { light: "rgba(232, 242, 252, 0.95)", dark: "rgba(31, 50, 84, 0.92)" },
			"--dsw-alias-button-ghost-active-fill": { light: "rgba(212, 229, 247, 0.80)", dark: "rgba(35, 56, 92, 0.78)" },
			"--dsw-alias-button-ghost-active-hover": { light: "rgba(198, 220, 244, 0.88)", dark: "rgba(44, 69, 112, 0.84)" },
			"--dsw-alias-button-ghost-active-border": { light: "rgba(116, 152, 194, 0.55)", dark: "rgba(166, 206, 248, 0.34)" },
			"--dsw-alias-button-contrast-fill": { light: "#263b57", dark: "#eef5ff" },
			"--dsw-alias-button-tool-bar-fill": both("rgba(22, 37, 64, 0.62)"),
			"--dsw-alias-button-tool-bar-hover": both("rgba(33, 54, 90, 0.78)"),
			"--dsw-alias-button-tool-bar-fill-invisible": both("rgba(10, 18, 34, 0.42)"),
			"--dsw-alias-interactive-bg-hover": { light: "rgba(20, 52, 92, 0.07)", dark: "rgba(186, 220, 255, 0.09)" },
			"--dsw-alias-interactive-bg-active": { light: "rgba(20, 52, 92, 0.13)", dark: "rgba(186, 220, 255, 0.16)" },
			"--dsw-alias-interactive-bg-hover-accent": { light: "rgba(220, 132, 51, 0.16)", dark: "rgba(232, 156, 77, 0.18)" },
			"--dsw-alias-interactive-bg-hover-solid": { light: "rgba(224, 236, 249, 0.92)", dark: "rgba(28, 46, 78, 0.88)" },

			// Markdown & code blocks
			"--dsw-alias-markdown-code-block": { light: "rgba(234, 242, 250, 0.90)", dark: "rgba(9, 16, 30, 0.84)" },
			"--dsw-alias-markdown-code-block-banner": { light: "rgba(224, 236, 248, 0.92)", dark: "rgba(13, 23, 42, 0.90)" },
			"--dsw-alias-markdown-inline-code": { light: "rgba(222, 235, 248, 0.90)", dark: "rgba(23, 38, 66, 0.86)" },
			"--dsw-alias-markdown-citation": { light: "rgba(216, 231, 247, 0.90)", dark: "rgba(27, 45, 76, 0.88)" },
			"--dsw-alias-markdown-tag": { light: "rgba(222, 235, 248, 0.90)", dark: "rgba(27, 45, 76, 0.88)" },
			"--dsw-alias-markdown-placeholder": { light: "rgba(234, 242, 250, 0.88)", dark: "rgba(18, 31, 54, 0.84)" },
			"--dsw-alias-markdown-code-segment-unselected": { light: "rgba(226, 237, 248, 0.88)", dark: "rgba(13, 23, 42, 0.84)" },
			"--dsw-alias-markdown-code-segment-selected": { light: "rgba(255, 255, 255, 0.95)", dark: "rgba(28, 46, 78, 0.92)" }
		};

		function overrides() {
			const tokens = { ...ALIASES };
			for (const [family, steps] of Object.entries(RAMPS)) {
				for (const [step, value] of Object.entries(steps)) {
					tokens[`--dsw-static-${family}-${step}`] = both(value);
				}
			}
			return tokens;
		}

		const WINTER_CSS = `
/* Midnight winter sky behind the entire dsh app */
html, body {
	background-color: #070d18 !important;
	background-image: linear-gradient(180deg, #050912 0%, #0a1426 42%, #132441 78%, #1d345c 100%) !important;
	background-attachment: fixed !important;
}

#root, #app, [data-dsh-root] {
	position: relative;
	z-index: 1;
}

/* Fixed atmospheric scenery layer behind the app */
#dsh-winter-scene {
	position: fixed;
	inset: 0;
	z-index: 0;
	pointer-events: none;
	overflow: hidden;
	user-select: none;
}

/* Glowing full moon in top-right */
#dsh-winter-scene .dsh-winter-moon-halo {
	position: absolute;
	top: -28px;
	right: 3%;
	width: 300px;
	height: 300px;
	border-radius: 50%;
	background: radial-gradient(
		circle,
		rgba(232, 241, 255, 0.24) 0%,
		rgba(168, 202, 248, 0.11) 36%,
		rgba(105, 148, 214, 0.04) 64%,
		transparent 78%
	);
}

#dsh-winter-scene .dsh-winter-moon {
	position: absolute;
	top: 52px;
	right: 8.5%;
	width: 58px;
	height: 58px;
	border-radius: 50%;
	background:
		radial-gradient(circle at 36% 34%, rgba(255, 255, 252, 0.98) 0%, rgba(242, 240, 229, 0.95) 56%, rgba(206, 214, 224, 0.92) 100%);
	box-shadow:
		0 0 22px 6px rgba(235, 244, 255, 0.42),
		0 0 70px 18px rgba(164, 202, 252, 0.22),
		inset -7px -6px 14px rgba(128, 144, 168, 0.35);
}

#dsh-winter-scene .dsh-winter-moon::after {
	content: "";
	position: absolute;
	inset: 0;
	border-radius: 50%;
	background:
		radial-gradient(circle at 62% 32%, rgba(140, 152, 168, 0.22) 0 11%, transparent 13%),
		radial-gradient(circle at 42% 60%, rgba(132, 146, 166, 0.18) 0 15%, transparent 18%),
		radial-gradient(circle at 68% 66%, rgba(138, 150, 168, 0.16) 0 9%, transparent 11%);
}

/* Hanging translucent icicles at top edges */
#dsh-winter-scene .dsh-winter-icicles-left {
	position: absolute;
	top: 0;
	left: 0;
	width: 340px;
	height: 54px;
	opacity: 0.78;
}

#dsh-winter-scene .dsh-winter-icicles-right {
	position: absolute;
	top: 0;
	right: 0;
	width: 420px;
	height: 58px;
	opacity: 0.80;
}

/* Layered snowy hills, pine trees & glowing cabin at bottom */
#dsh-winter-scene .dsh-winter-horizon {
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	width: 100%;
	height: 175px;
	opacity: 0.94;
}

@keyframes dsh-winter-hearth {
	0%, 100% { opacity: 0.88; }
	50% { opacity: 1; }
}
#dsh-winter-scene .dsh-winter-cabin-glow {
	animation: dsh-winter-hearth 3.8s ease-in-out infinite;
}

/* Continuous snowfall + snow accumulation canvas above everything, zero pointer interference */
#dsh-winter-snow {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	z-index: 9999;
	pointer-events: none;
}

/* Solid midnight backdrop on the bottom composer + status-bar dock so scrolled chat text never bleeds through */
[data-dsh-winter-dock="1"] {
	background: linear-gradient(180deg, rgba(8, 15, 28, 0) 0%, rgba(8, 15, 28, 0.96) 14%, rgba(8, 15, 28, 0.99) 100%) !important;
	backdrop-filter: blur(14px);
	-webkit-backdrop-filter: blur(14px);
}

/* Subtle frost glass sheen on scrollbars */
::-webkit-scrollbar-thumb {
	background: rgba(164, 200, 240, 0.24) !important;
	border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
	background: rgba(186, 218, 255, 0.38) !important;
}
`;

		const ICICLES_LEFT_SVG = `
<svg class="dsh-winter-icicles-left" viewBox="0 0 340 54" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<linearGradient id="dsh-ice-l" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#eaf5ff" stop-opacity="0.92"/>
			<stop offset="55%" stop-color="#b9d8f4" stop-opacity="0.62"/>
			<stop offset="100%" stop-color="#8cb8e4" stop-opacity="0.18"/>
		</linearGradient>
	</defs>
	<path d="M0,0 L340,0 L340,3 Q325,5 316,3 L311,18 L307,3 L292,3 L287,25 L283,3 L266,3 L260,34 L255,3 L236,3 L231,19 L227,3 L210,3 L204,28 L199,3 L178,3 L172,42 L166,3 L146,3 L141,22 L137,3 L116,3 L110,48 L104,3 L86,3 L81,26 L77,3 L58,3 L52,36 L47,3 L32,3 L27,18 L23,3 L10,3 L6,24 L0,4 Z" fill="url(#dsh-ice-l)"/>
</svg>`;

		const ICICLES_RIGHT_SVG = `
<svg class="dsh-winter-icicles-right" viewBox="0 0 420 58" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<linearGradient id="dsh-ice-r" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#eef7ff" stop-opacity="0.94"/>
			<stop offset="55%" stop-color="#bddaf6" stop-opacity="0.64"/>
			<stop offset="100%" stop-color="#8fbce8" stop-opacity="0.18"/>
		</linearGradient>
	</defs>
	<path d="M0,0 L420,0 L420,5 L412,24 L407,3 L392,3 L386,38 L380,3 L362,3 L356,28 L351,3 L334,3 L328,50 L321,3 L302,3 L297,22 L292,3 L274,3 L268,44 L262,3 L244,3 L239,30 L234,3 L214,3 L208,36 L202,3 L184,3 L179,19 L175,3 L154,3 L148,46 L142,3 L124,3 L119,25 L114,3 L94,3 L88,33 L83,3 L62,3 L57,17 L53,3 L34,3 L29,26 L25,3 L10,3 L0,2 Z" fill="url(#dsh-ice-r)"/>
</svg>`;

		const HORIZON_SVG = `
<svg class="dsh-winter-horizon" viewBox="0 0 1440 175" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<linearGradient id="dsh-hill-back" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#1b2c4d"/>
			<stop offset="100%" stop-color="#12203a"/>
		</linearGradient>
		<linearGradient id="dsh-hill-mid" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#4e6386"/>
			<stop offset="100%" stop-color="#2c3e5e"/>
		</linearGradient>
		<linearGradient id="dsh-snow-front" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#e3eefb"/>
			<stop offset="60%" stop-color="#c4d6ec"/>
			<stop offset="100%" stop-color="#9fb7d6"/>
		</linearGradient>
		<radialGradient id="dsh-cabin-aura" cx="50%" cy="50%" r="50%">
			<stop offset="0%" stop-color="#ffcf75" stop-opacity="0.72"/>
			<stop offset="55%" stop-color="#f09d42" stop-opacity="0.22"/>
			<stop offset="100%" stop-color="#f09d42" stop-opacity="0"/>
		</radialGradient>
	</defs>

	<!-- Distant pine silhouettes (left cluster) -->
	<g fill="#0c172b" stroke="#6d89b0" stroke-width="0.6" stroke-opacity="0.45">
		<polygon points="72,62 60,95 84,95"/>
		<polygon points="116,42 98,92 134,92"/>
		<polygon points="154,66 144,96 164,96"/>
		<polygon points="348,65 339,94 357,94"/>
		<polygon points="382,58 371,94 393,94"/>
	</g>
	<!-- Distant pine silhouettes (right cluster) -->
	<g fill="#0c172b" stroke="#6d89b0" stroke-width="0.6" stroke-opacity="0.45">
		<polygon points="992,72 984,98 1000,98"/>
		<polygon points="1032,58 1018,98 1046,98"/>
		<polygon points="1064,74 1057,100 1071,100"/>
		<polygon points="1308,60 1295,98 1321,98"/>
		<polygon points="1348,74 1340,100 1356,100"/>
	</g>

	<!-- Cozy little cabin on left hill -->
	<g transform="translate(222, 66)">
		<circle class="dsh-winter-cabin-glow" cx="18" cy="20" r="24" fill="url(#dsh-cabin-aura)"/>
		<rect x="26" y="4" width="4.5" height="9" fill="#182742"/>
		<path d="M28,2 C26,-4 31,-9 29,-16" stroke="#b9d0ec" stroke-opacity="0.42" stroke-width="1.6" fill="none" stroke-linecap="round"/>
		<rect x="6" y="15" width="24" height="14" fill="#101c31"/>
		<polygon points="2,16 18,4 34,16" fill="#1b2c4a"/>
		<path d="M1,16 L18,3 L35,16" stroke="#eaf4ff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
		<rect class="dsh-winter-cabin-glow" x="13" y="19" width="10" height="7" rx="1" fill="#ffcf6b"/>
		<line x1="18" y1="19" x2="18" y2="26" stroke="#7d4a15" stroke-width="0.9"/>
		<line x1="13" y1="22.5" x2="23" y2="22.5" stroke="#7d4a15" stroke-width="0.9"/>
	</g>

	<!-- Back rolling hill -->
	<path d="M0,94 Q170,76 340,89 T720,96 T1120,88 T1440,86 L1440,175 L0,175 Z" fill="url(#dsh-hill-back)" stroke="#627ea6" stroke-opacity="0.35" stroke-width="1.2"/>

	<!-- Mid snowy drift (kept deep-slate behind the bottom status bar for text legibility) -->
	<path d="M0,134 Q190,122 380,138 T800,132 T1180,136 T1440,128 L1440,175 L0,175 Z" fill="url(#dsh-hill-mid)" fill-opacity="0.55" stroke="#8eb0d8" stroke-opacity="0.32" stroke-width="1"/>

	<!-- Foreground snow rim (low profile so bottom status bar text stays crisp) -->
	<path d="M0,164 Q160,159 330,167 T710,165 T1100,166 T1440,162 L1440,175 L0,175 Z" fill="url(#dsh-snow-front)" fill-opacity="0.78"/>
</svg>`;

		/** Mounts the fixed night sky scenery + continuous snowfall & snow accumulation canvas. */
		function mountWinterAtmosphere() {
			if (typeof document === "undefined" || typeof window === "undefined") {
				return () => {};
			}

			// 1. Stylesheet
			const style = document.createElement("style");
			style.dataset.dshWinter = "css";
			style.textContent = WINTER_CSS;
			document.head.appendChild(style);

			// 2. Scenery layer (moon, icicles, snowy horizon + cabin)
			const scene = document.createElement("div");
			scene.id = "dsh-winter-scene";
			scene.setAttribute("aria-hidden", "true");
			scene.innerHTML =
				'<div class="dsh-winter-moon-halo"></div>' +
				'<div class="dsh-winter-moon"></div>' +
				ICICLES_LEFT_SVG +
				ICICLES_RIGHT_SVG +
				HORIZON_SVG;
			document.body.prepend(scene);

			// 3. Continuous snowfall + accumulation canvas
			const canvas = document.createElement("canvas");
			canvas.id = "dsh-winter-snow";
			canvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(canvas);

			const ctx2d = canvas.getContext ? canvas.getContext("2d") : null;
			if (!ctx2d) {
				return () => {
					style.remove();
					scene.remove();
					canvas.remove();
				};
			}

			const reducedMotion =
				typeof window.matchMedia === "function" &&
				window.matchMedia("(prefers-reduced-motion: reduce)").matches;

			let width = window.innerWidth || 1280;
			let height = window.innerHeight || 800;
			let dpr = Math.min(window.devicePixelRatio || 1, 2);

			function resize() {
				width = window.innerWidth || 1280;
				height = window.innerHeight || 800;
				dpr = Math.min(window.devicePixelRatio || 1, 2);
				canvas.width = Math.floor(width * dpr);
				canvas.height = Math.floor(height * dpr);
				ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
			}
			resize();

			// -----------------------------------------------------------------
			// Snow-accumulation ledge tracker
			// -----------------------------------------------------------------
			// Maps each DOM Element -> height-map bank so snow persists smoothly
			// as the element shifts (e.g. during chat scroll or window resize).
			const bankMap = new WeakMap();
			let groundBank = null;
			let activeLedges = [];
			let activeOccluders = [];
			const BIN_PX = 8;

			function createBank(spanPx, maxDepth, initialSeed) {
				const count = Math.max(8, Math.ceil(spanPx / BIN_PX) + 1);
				const heights = new Float32Array(count);
				// Start with a subtle natural dusting so ledges immediately feel wintry
				// and then build up thicker as snowflakes land.
				if (initialSeed > 0) {
					for (let i = 0; i < count; i++) {
						const u = i / (count - 1);
						const edgeTaper = Math.sin(u * Math.PI);
						const wave = 0.72 + 0.28 * Math.sin(u * Math.PI * 5 + 0.8);
						heights[i] = initialSeed * Math.pow(edgeTaper, 0.55) * wave;
					}
				}
				return { heights, count, maxDepth };
			}

			function getOrResizeBank(el, spanPx, maxDepth, initialSeed) {
				let bank = el ? bankMap.get(el) : groundBank;
				const needed = Math.max(8, Math.ceil(spanPx / BIN_PX) + 1);
				if (!bank) {
					bank = createBank(spanPx, maxDepth, initialSeed);
					if (el) bankMap.set(el, bank);
					else groundBank = bank;
					return bank;
				}
				if (Math.abs(bank.count - needed) > 2) {
					// Resample existing snow height-map smoothly onto new width
					const next = new Float32Array(needed);
					for (let i = 0; i < needed; i++) {
						const srcIdx = Math.min(
							bank.count - 1,
							Math.round((i / (needed - 1)) * (bank.count - 1))
						);
						next[i] = bank.heights[srcIdx];
					}
					bank.heights = next;
					bank.count = needed;
					bank.maxDepth = maxDepth;
				}
				return bank;
			}

			function isTransparentBg(bg) {
				if (!bg || bg === "transparent" || bg === "none") return true;
				const m = bg.match(/rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+(?:\s*,\s*([\d.]+))?\s*\)/);
				if (!m) return false;
				return m[1] !== undefined && parseFloat(m[1]) < 0.08;
			}

			function findComposerWrapper(inputEl) {
				let cur = inputEl;
				let best = inputEl;
				for (let depth = 0; depth < 6 && cur && cur !== document.body; depth++) {
					const rect = cur.getBoundingClientRect();
					if (rect.width >= 260 && rect.width <= width * 0.92 && rect.height >= 44 && rect.height <= 320) {
						const cs = window.getComputedStyle(cur);
						const br = parseFloat(cs.borderTopLeftRadius) || 0;
						const bw = parseFloat(cs.borderTopWidth) || 0;
						if (br >= 8 || bw > 0 || !isTransparentBg(cs.backgroundColor)) {
							best = cur;
						}
					}
					cur = cur.parentElement;
				}
				return best;
			}

			function isPointInOccluder(x, y) {
				for (let o = 0; o < activeOccluders.length; o++) {
					const el = activeOccluders[o];
					if (!el || !el.isConnected) continue;
					const r = el.getBoundingClientRect();
					if (r.width < 80 || r.height < 40) continue;
					if (x >= r.left - 3 && x <= r.right + 3 && y >= r.top - 3 && y <= r.bottom + 3) {
						return true;
					}
				}
				return false;
			}

			function scanLedges() {
				if (typeof document.querySelectorAll !== "function" || typeof window.getComputedStyle !== "function") {
					return;
				}

				// 0. Collect visible floating popovers, menus, listbox pickers, portals, and dialogs FIRST
				// so we never attach snow ledges to them and always erase underlying snow behind them.
				const occluders = [];
				const occSeen = new Set();
				const occSelectors = [
					'[role="dialog"]',
					'[role="menu"]',
					'[role="listbox"]',
					'[data-radix-popper-content-wrapper]',
					'[data-floating-ui-portal]',
					'[class*="popover" i]',
					'[class*="dropdown" i]',
					'[class*="modal" i]',
					'[class*="menu" i]',
					'[class*="floating" i]',
					'[class*="popup" i]'
				].join(", ");

				function considerOccluder(el, fromPortal) {
					if (!el || el.nodeType !== 1 || occSeen.has(el)) return;
					const tag = el.tagName;
					if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META") return;
					if (el.id === "dsh-winter-scene" || el.id === "dsh-winter-snow" || el.id === "root" || el.id === "app") return;
					if (el.hasAttribute && el.hasAttribute("data-dsh-root")) return;
					occSeen.add(el);
					const rect = el.getBoundingClientRect();
					if (rect.width < 100 || rect.height < 44) return;
					if (rect.width > width * 0.92 && rect.height > height * 0.92) return;
					// Skip full-height left sidebars
					if (rect.height > height * 0.85 && rect.left <= 8) return;
					if (rect.right < 0 || rect.left > width || rect.bottom < 0 || rect.top > height) return;
					const cs = window.getComputedStyle(el);
					if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.12 || cs.pointerEvents === "none") return;
					const z = parseInt(cs.zIndex, 10);
					const isFloating = cs.position === "fixed" || cs.position === "absolute" || (!Number.isNaN(z) && z >= 10);
					const hasSurface = !isTransparentBg(cs.backgroundColor) || (cs.boxShadow && cs.boxShadow !== "none") || (cs.backdropFilter && cs.backdropFilter !== "none");
					const isSemantic = typeof el.matches === "function" && el.matches('[role="dialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]');
					if (isSemantic || (isFloating && hasSurface) || (fromPortal && hasSurface)) {
						occluders.push(el);
					}
				}

				function walkPortal(rootEl, depth) {
					if (!rootEl || rootEl.nodeType !== 1 || depth > 4) return;
					considerOccluder(rootEl, true);
					const kids = rootEl.children;
					if (!kids) return;
					for (let i = 0; i < kids.length; i++) {
						walkPortal(kids[i], depth + 1);
					}
				}

				const matchedOcc = document.querySelectorAll(occSelectors);
				for (let i = 0; i < matchedOcc.length; i++) considerOccluder(matchedOcc[i], false);
				if (document.body && document.body.children) {
					for (let i = 0; i < document.body.children.length; i++) {
						const child = document.body.children[i];
						if (!child || child.id === "root" || child.id === "app" || child.id === "dsh-winter-scene" || child.id === "dsh-winter-snow") continue;
						if (child.hasAttribute && child.hasAttribute("data-dsh-root")) continue;
						walkPortal(child, 0);
					}
				}
				activeOccluders = occluders;

				const found = [];
				const seen = new Set();
				const composerBoxes = [];

				function isTopEdgeVisible(el, rect) {
					// Reject if clipped above/below an ancestor scroll/overflow container
					let parent = el.parentElement;
					while (parent && parent !== document.body && parent !== document.documentElement) {
						const pcs = window.getComputedStyle(parent);
						const oy = pcs.overflowY;
						if (oy === "auto" || oy === "scroll" || oy === "hidden" || oy === "clip") {
							const pr = parent.getBoundingClientRect();
							if (rect.top < pr.top + 6 || rect.top > pr.bottom - 6) return false;
						}
						parent = parent.parentElement;
					}
					// Reject if the top edge is physically covered by another element (e.g. floating composer or header)
					if (typeof document.elementFromPoint === "function") {
						const sampleY = Math.min(height - 2, Math.max(2, rect.top + 5));
						const xs = [
							rect.left + rect.width * 0.25,
							rect.left + rect.width * 0.5,
							rect.left + rect.width * 0.75
						];
						let visibleHits = 0;
						for (let s = 0; s < xs.length; s++) {
							const sx = Math.min(width - 2, Math.max(2, xs[s]));
							const hit = document.elementFromPoint(sx, sampleY);
							if (hit && (hit === el || el.contains(hit) || hit.contains(el))) {
								visibleHits++;
							}
						}
						if (visibleHits < 2) return false;
					}
					return true;
				}

				function tryAdd(el, priority, isHero) {
					if (!el || seen.has(el)) return;
					if (el.id === "dsh-winter-scene" || el.id === "dsh-winter-snow") return;
					for (let o = 0; o < activeOccluders.length; o++) {
						const occ = activeOccluders[o];
						if (occ === el || (occ.contains && occ.contains(el))) return;
					}
					const rect = el.getBoundingClientRect();
					if (rect.width < 110 || rect.height < 32) return;
					if (rect.width > width * 0.94) return;
					if (rect.top < 28 || rect.top > height - 24) return;
					if (rect.right < 20 || rect.left > width - 20) return;

					const cs = window.getComputedStyle(el);
					if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.15) return;

					// Never let scrolled chat elements draw snow inside or below the floating composer box
					if (priority < 100) {
						for (let c = 0; c < composerBoxes.length; c++) {
							const cb = composerBoxes[c];
							const horizOverlap = Math.min(rect.right, cb.right) - Math.max(rect.left, cb.left) > 16;
							if (horizOverlap && rect.top >= cb.top - 16) return;
						}
						if (!isTopEdgeVisible(el, rect)) return;
					}

					seen.add(el);
					const br = Math.min(20, Math.max(4, parseFloat(cs.borderTopLeftRadius) || 10));
					const maxDepth = isHero ? 18 : 14;
					if (priority === 100) {
						composerBoxes.push({ left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom });
					}
					found.push({
						el,
						left: Math.max(0, rect.left),
						right: Math.min(width, rect.right),
						top: rect.top,
						width: Math.min(width, rect.right) - Math.max(0, rect.left),
						height: rect.height,
						radius: br,
						priority,
						isHero,
						bank: getOrResizeBank(el, rect.width, maxDepth, 0)
					});
				}

				// 1. Composer / prompt input box (highest priority — hero snow cap + frost filigree)
				const inputs = document.querySelectorAll('textarea, [contenteditable="true"], [role="textbox"]');
				for (let i = 0; i < inputs.length; i++) {
					const wrapper = findComposerWrapper(inputs[i]);
					tryAdd(wrapper, 100, true);
					// Tag the bottom composer + status-bar dock so scrolled chat text behind it is masked cleanly
					if (wrapper && wrapper.getBoundingClientRect) {
						let dock = wrapper;
						let cur = wrapper.parentElement;
						for (let d = 0; d < 5 && cur && cur !== document.body; d++) {
							const dr = cur.getBoundingClientRect();
							if (dr.height > Math.min(420, height * 0.55)) break;
							if (cur.querySelector && cur.querySelector("pre, article")) break;
							if (dr.bottom >= height - 32) {
								dock = cur;
							}
							cur = cur.parentElement;
						}
						if (dock && dock.dataset && dock.dataset.dshWinterDock !== "1") {
							dock.dataset.dshWinterDock = "1";
						}
						const sib = dock && dock.nextElementSibling;
						if (sib && sib.getBoundingClientRect) {
							const sr = sib.getBoundingClientRect();
							if (sr.height > 0 && sr.height <= 64 && sr.bottom >= height - 16 && sib.dataset) {
								sib.dataset.dshWinterDock = "1";
							}
						}
					}
				}

				// 2. Code blocks, cards, and prominent rounded panels (excluding transient overlays & frost duplication)
				const candidates = document.querySelectorAll(
					'pre, form, article, section, [class*="card" i], [class*="composer" i], [class*="panel" i], [class*="bubble" i]'
				);
				for (let i = 0; i < candidates.length && found.length < 40; i++) {
					const el = candidates[i];
					if (seen.has(el)) continue;
					const rect = el.getBoundingClientRect();
					if (rect.width < 140 || rect.height < 40 || rect.width > width * 0.90) continue;
					if (rect.top < 36 || rect.top > height - 30) continue;
					const cs = window.getComputedStyle(el);
					const br = parseFloat(cs.borderTopLeftRadius) || 0;
					const hasBorder = (parseFloat(cs.borderTopWidth) || 0) >= 0.5;
					const hasBg = !isTransparentBg(cs.backgroundColor);
					if (br >= 6 && (hasBorder || hasBg)) {
						tryAdd(el, 30, false);
					}
				}

				// Sort by priority desc, then deduplicate overlapping top edges
				found.sort((a, b) => b.priority - a.priority || b.width - a.width);
				const deduped = [];
				for (let i = 0; i < found.length && deduped.length < 12; i++) {
					const cand = found[i];
					let overlaps = false;
					for (let j = 0; j < deduped.length; j++) {
						const ex = deduped[j];
						const closeY = Math.abs(cand.top - ex.top) < 18;
						const overlapX = Math.min(cand.right, ex.right) - Math.max(cand.left, ex.left) > 30;
						if (closeY && overlapX) {
							overlaps = true;
							break;
						}
					}
					if (!overlaps) deduped.push(cand);
				}

				// Always include the bottom viewport snowbank (low max depth so status bar text stays clear)
				deduped.push({
					el: null,
					left: 0,
					right: width,
					top: height,
					width,
					height: 0,
					radius: 0,
					priority: 10,
					isHero: false,
					isGround: true,
					bank: getOrResizeBank(null, width, 9, 0)
				});

				activeLedges = deduped;
			}

			function depositSnow(ledge, x, amount) {
				const bank = ledge.bank;
				const relX = x - ledge.left;
				if (relX < 0 || relX > ledge.width) return;
				const idx = Math.round(relX / BIN_PX);
				const kernel = [0.25, 0.62, 1.0, 0.62, 0.25];
				for (let k = -2; k <= 2; k++) {
					const bi = idx + k;
					if (bi < 0 || bi >= bank.count) continue;
					const u = bi / (bank.count - 1);
					// Taper naturally at rounded corners (except full-width ground bank)
					const edgeCap = ledge.isGround ? 1.0 : Math.pow(Math.sin(u * Math.PI), 0.42);
					const localMax = bank.maxDepth * Math.max(0.18, edgeCap);
					bank.heights[bi] = Math.min(localMax, bank.heights[bi] + amount * kernel[k + 2]);
				}
			}

			// Mass-conserving angle-of-repose relaxation: steep peaks slide gently
			// onto lower neighbors without ever shrinking or flattening total snow.
			function smoothBanks() {
				const maxSlope = 1.8;
				for (let l = 0; l < activeLedges.length; l++) {
					const h = activeLedges[l].bank.heights;
					const n = h.length;
					if (n < 3) continue;
					for (let i = 0; i < n - 1; i++) {
						const diff = h[i] - h[i + 1];
						if (diff > maxSlope) {
							const transfer = (diff - maxSlope) * 0.22;
							h[i] -= transfer;
							h[i + 1] += transfer;
						} else if (diff < -maxSlope) {
							const transfer = (-diff - maxSlope) * 0.22;
							h[i] += transfer;
							h[i + 1] -= transfer;
						}
					}
				}
			}

			// Draw delicate frost-crystal filigree in top-right corner of hero ledges
			function drawCornerFrost(ledge) {
				if (!ledge.isHero || ledge.width < 260 || ledge.height < 64) return;
				const r = Math.min(ledge.radius || 14, 24);
				const cx = ledge.right - Math.max(3, r * 0.25);
				const cy = ledge.top + Math.max(3, r * 0.25);
				const boxH = Math.min(68, ledge.height);
				ctx2d.save();
				// Clip strictly inside the rounded top-right corner of the composer/card
				ctx2d.beginPath();
				ctx2d.moveTo(ledge.right - 68, ledge.top);
				ctx2d.lineTo(ledge.right - r, ledge.top);
				ctx2d.arcTo(ledge.right, ledge.top, ledge.right, ledge.top + r, r);
				ctx2d.lineTo(ledge.right, ledge.top + boxH);
				ctx2d.lineTo(ledge.right - 68, ledge.top + boxH);
				ctx2d.closePath();
				ctx2d.clip();

				const grad = ctx2d.createRadialGradient(cx, cy, 2, cx, cy, 62);
				grad.addColorStop(0, "rgba(220, 240, 255, 0.22)");
				grad.addColorStop(0.6, "rgba(186, 220, 255, 0.08)");
				grad.addColorStop(1, "rgba(186, 220, 255, 0)");
				ctx2d.fillStyle = grad;
				ctx2d.beginPath();
				ctx2d.arc(cx, cy, 62, 0, Math.PI * 2);
				ctx2d.fill();

				ctx2d.strokeStyle = "rgba(224, 242, 255, 0.32)";
				ctx2d.lineWidth = 0.75;
				ctx2d.lineCap = "round";
				const rays = [Math.PI * 0.56, Math.PI * 0.68, Math.PI * 0.79, Math.PI * 0.90];
				const lengths = [44, 56, 48, 36];
				for (let i = 0; i < rays.length; i++) {
					const a = rays[i];
					const len = lengths[i];
					const ex = cx + Math.cos(a) * len;
					const ey = cy + Math.sin(a) * len;
					ctx2d.beginPath();
					ctx2d.moveTo(cx, cy);
					ctx2d.lineTo(ex, ey);
					for (let s = 0.35; s <= 0.78; s += 0.22) {
						const bx = cx + Math.cos(a) * len * s;
						const by = cy + Math.sin(a) * len * s;
						const barb = (1 - s) * 14;
						ctx2d.moveTo(bx, by);
						ctx2d.lineTo(bx + Math.cos(a + 0.55) * barb, by + Math.sin(a + 0.55) * barb);
						ctx2d.moveTo(bx, by);
						ctx2d.lineTo(bx + Math.cos(a - 0.55) * barb, by + Math.sin(a - 0.55) * barb);
					}
					ctx2d.stroke();
				}
				ctx2d.restore();
			}

			function drawSnowCap(ledge) {
				const bank = ledge.bank;
				const h = bank.heights;
				const n = bank.count;
				if (n < 3) return;

				const inset = ledge.isGround ? 0 : Math.min(ledge.radius * 0.45, 8);
				const startX = ledge.left + inset;
				const usableW = Math.max(8, ledge.width - inset * 2);
				const baseY = ledge.top + (ledge.isGround ? 1 : 1.5);

				let maxH = 0;
				for (let i = 0; i < n; i++) if (h[i] > maxH) maxH = h[i];
				if (maxH < 0.35) return;

				ctx2d.save();
				ctx2d.beginPath();
				ctx2d.moveTo(startX, baseY);

				for (let i = 0; i < n; i++) {
					const x = startX + (i / (n - 1)) * usableW;
					const y = baseY - h[i];
					if (i === 0) {
						ctx2d.lineTo(x, y);
					} else {
						const prevX = startX + ((i - 1) / (n - 1)) * usableW;
						const prevY = baseY - h[i - 1];
						const mx = (prevX + x) * 0.5;
						const my = (prevY + y) * 0.5;
						ctx2d.quadraticCurveTo(prevX, prevY, mx, my);
					}
				}
				ctx2d.lineTo(startX + usableW, baseY);

				if (!ledge.isGround) {
					ctx2d.lineTo(startX + usableW - 6, baseY + 1.4);
					ctx2d.quadraticCurveTo(startX + usableW * 0.5, baseY + 2.2, startX + 6, baseY + 1.4);
				}
				ctx2d.closePath();

				const grad = ctx2d.createLinearGradient(0, baseY - maxH - 2, 0, baseY + 2);
				grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
				grad.addColorStop(0.65, "rgba(226, 240, 255, 0.92)");
				grad.addColorStop(1, "rgba(176, 206, 238, 0.85)");

				ctx2d.shadowColor = "rgba(150, 198, 248, 0.35)";
				ctx2d.shadowBlur = 5;
				ctx2d.fillStyle = grad;
				ctx2d.fill();

				ctx2d.shadowBlur = 0;
				ctx2d.strokeStyle = "rgba(255, 255, 255, 0.72)";
				ctx2d.lineWidth = 0.85;
				ctx2d.stroke();
				ctx2d.restore();
			}

			// -----------------------------------------------------------------
			// Multi-layer snowfall particle pool + landing/brush puffs
			// -----------------------------------------------------------------
			const flakes = [];
			const puffs = [];
			const rand = (min, max) => min + Math.random() * (max - min);

			function makeFlake(kind, randomY) {
				const y = randomY ? rand(0, height) : rand(-24, -4);
				if (kind === "far") {
					return {
						kind,
						x: rand(0, width),
						y,
						r: rand(0.9, 1.7),
						vy: rand(18, 32),
						vx: rand(-5, 8),
						swayAmp: rand(6, 16),
						swayFreq: rand(0.35, 0.8),
						phase: rand(0, Math.PI * 2),
						alpha: rand(0.28, 0.56)
					};
				}
				if (kind === "mid") {
					return {
						kind,
						x: rand(0, width),
						y,
						r: rand(2.0, 3.7),
						vy: rand(32, 58),
						vx: rand(-8, 14),
						swayAmp: rand(12, 26),
						swayFreq: rand(0.45, 0.95),
						phase: rand(0, Math.PI * 2),
						alpha: rand(0.48, 0.84)
					};
				}
				if (kind === "crystal") {
					return {
						kind,
						x: rand(0, width),
						y,
						r: rand(4.0, 6.2),
						vy: rand(24, 42),
						vx: rand(-6, 12),
						swayAmp: rand(14, 28),
						swayFreq: rand(0.4, 0.75),
						phase: rand(0, Math.PI * 2),
						rot: rand(0, Math.PI * 2),
						vRot: rand(-0.6, 0.6),
						alpha: rand(0.55, 0.86)
					};
				}
				return {
					kind: "bokeh",
					x: rand(0, width),
					y,
					r: rand(5.5, 9.5),
					vy: rand(42, 68),
					vx: rand(-10, 16),
					swayAmp: rand(18, 34),
					swayFreq: rand(0.3, 0.6),
					phase: rand(0, Math.PI * 2),
					alpha: rand(0.10, 0.22)
				};
			}

			for (let i = 0; i < 80; i++) flakes.push(makeFlake("far", true));
			for (let i = 0; i < 70; i++) flakes.push(makeFlake("mid", true));
			for (let i = 0; i < 16; i++) flakes.push(makeFlake("crystal", true));
			for (let i = 0; i < 10; i++) flakes.push(makeFlake("bokeh", true));

			function drawCrystal(x, y, r, rot, alpha) {
				ctx2d.save();
				ctx2d.translate(x, y);
				ctx2d.rotate(rot);
				ctx2d.strokeStyle = `rgba(232, 244, 255, ${alpha})`;
				ctx2d.lineWidth = 0.9;
				ctx2d.lineCap = "round";
				for (let i = 0; i < 6; i++) {
					ctx2d.rotate(Math.PI / 3);
					ctx2d.beginPath();
					ctx2d.moveTo(0, 0);
					ctx2d.lineTo(0, -r);
					ctx2d.moveTo(0, -r * 0.56);
					ctx2d.lineTo(-r * 0.24, -r * 0.76);
					ctx2d.moveTo(0, -r * 0.56);
					ctx2d.lineTo(r * 0.24, -r * 0.76);
					ctx2d.stroke();
				}
				ctx2d.restore();
			}

			// Cursor snow-brushing: carves a groove through snowbanks and kicks up puffs
			function onMouseMove(e) {
				const mx = e.clientX;
				const my = e.clientY;
				if (activeOccluders.length > 0 && isPointInOccluder(mx, my)) return;
				for (let l = 0; l < activeLedges.length; l++) {
					const ledge = activeLedges[l];
					if (mx < ledge.left || mx > ledge.right) continue;
					if (Math.abs(my - ledge.top) > 24) continue;
					const bank = ledge.bank;
					const idx = Math.round((mx - ledge.left) / BIN_PX);
					for (let k = -3; k <= 3; k++) {
						const bi = idx + k;
						if (bi < 0 || bi >= bank.count) continue;
						const factor = 1 - Math.abs(k) / 4;
						if (bank.heights[bi] > 0.6) {
							bank.heights[bi] = Math.max(0, bank.heights[bi] - 2.4 * factor);
							if (puffs.length < 48 && Math.random() < 0.45) {
								puffs.push({
									x: mx + rand(-12, 12),
									y: ledge.top - rand(1, 8),
									vx: rand(-34, 34),
									vy: rand(-42, -12),
									r: rand(1.4, 2.9),
									life: 1.0
								});
							}
						}
					}
				}
			}

			let smoothTimer = 0;
			let scanTimer = 0;
			let needsScan = false;

			function drawFrame(dt, elapsed) {
				ctx2d.clearRect(0, 0, width, height);

				// Refresh DOM ledge & overlay positions immediately on DOM changes or periodically
				scanTimer += dt;
				if (needsScan || scanTimer >= 0.65) {
					needsScan = false;
					scanTimer = 0;
					scanLedges();
				}

				// Periodically relax steep snow peaks (mass-conserving)
				smoothTimer += dt;
				if (smoothTimer >= 0.25) {
					smoothTimer = 0;
					smoothBanks();
				}

				// 1. Render corner frost & accumulated snow caps on all active ledges
				for (let l = 0; l < activeLedges.length; l++) {
					drawCornerFrost(activeLedges[l]);
					drawSnowCap(activeLedges[l]);
				}

				// 2. Cleanly erase snow caps & corner frost behind any open floating popovers/menus/dialogs.
				// Uses destination-out (strict union, never XOR/evenodd inversion) with live rects each frame.
				if (activeOccluders.length > 0) {
					ctx2d.save();
					ctx2d.globalCompositeOperation = "destination-out";
					ctx2d.fillStyle = "#000000";
					for (let o = 0; o < activeOccluders.length; o++) {
						const el = activeOccluders[o];
						if (!el || !el.isConnected) continue;
						const r = el.getBoundingClientRect();
						if (r.width < 80 || r.height < 40) continue;
						const pad = 3;
						ctx2d.fillRect(r.left - pad, r.top - pad, r.width + pad * 2, r.height + pad * 2);
					}
					ctx2d.restore();
				}

				// 2. Render & advance falling snowflakes
				const windGust = Math.sin(elapsed * 0.22) * 14 + Math.cos(elapsed * 0.09) * 8;

				for (let i = 0; i < flakes.length; i++) {
					const f = flakes[i];
					if (dt > 0) {
						const prevY = f.y;
						f.y += f.vy * dt;
						f.x += (f.vx + windGust * (f.kind === "far" ? 0.35 : 0.75)) * dt;
						f.x += Math.sin(elapsed * f.swayFreq + f.phase) * f.swayAmp * dt;
						if (f.kind === "crystal") f.rot += f.vRot * dt;

						// Check landing on UI ledges
						let landed = false;
						if (f.kind !== "bokeh") {
							for (let l = 0; l < activeLedges.length; l++) {
								const ledge = activeLedges[l];
								if (f.x < ledge.left + 4 || f.x > ledge.right - 4) continue;
								const bank = ledge.bank;
								const bi = Math.min(bank.count - 1, Math.max(0, Math.round((f.x - ledge.left) / BIN_PX)));
								const surfaceY = ledge.top - bank.heights[bi];
								if (prevY <= surfaceY + 3 && f.y >= surfaceY - 1) {
									if (activeOccluders.length > 0 && isPointInOccluder(f.x, surfaceY)) continue;
									if (ledge.isGround || Math.random() < 0.62) {
										const deposit = f.kind === "crystal" ? 1.8 : f.kind === "mid" ? 1.25 : 0.65;
										depositSnow(ledge, f.x, deposit);
										// Subtle landing sparkle puff
										if (puffs.length < 48 && f.kind !== "far") {
											puffs.push({
												x: f.x,
												y: surfaceY,
												vx: rand(-12, 12),
												vy: rand(-16, -5),
												r: rand(1.0, 1.8),
												life: 0.55
											});
										}
										flakes[i] = makeFlake(f.kind, false);
										landed = true;
										break;
									}
								}
							}
						}
						if (landed) continue;

						if (f.y > height + 16) {
							flakes[i] = makeFlake(f.kind, false);
							continue;
						}
						if (f.x > width + 20) f.x = -16;
						if (f.x < -20) f.x = width + 16;
					}

					if (f.kind === "crystal") {
						drawCrystal(f.x, f.y, f.r, f.rot, f.alpha);
					} else if (f.kind === "bokeh" || f.kind === "mid") {
						const grad = ctx2d.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
						grad.addColorStop(0, `rgba(240, 248, 255, ${f.alpha})`);
						grad.addColorStop(0.55, `rgba(210, 232, 255, ${f.alpha * 0.55})`);
						grad.addColorStop(1, "rgba(210, 232, 255, 0)");
						ctx2d.fillStyle = grad;
						ctx2d.beginPath();
						ctx2d.arc(f.x, f.y, f.r, 0, Math.PI * 2);
						ctx2d.fill();
					} else {
						ctx2d.fillStyle = `rgba(230, 242, 255, ${f.alpha})`;
						ctx2d.beginPath();
						ctx2d.arc(f.x, f.y, f.r, 0, Math.PI * 2);
						ctx2d.fill();
					}
				}

				// 3. Render brushed snow puffs
				for (let i = puffs.length - 1; i >= 0; i--) {
					const p = puffs[i];
					if (dt > 0) {
						p.x += p.vx * dt;
						p.y += p.vy * dt;
						p.vy += 45 * dt;
						p.life -= dt * 1.4;
					}
					if (p.life <= 0) {
						puffs.splice(i, 1);
						continue;
					}
					ctx2d.fillStyle = `rgba(240, 248, 255, ${p.life * 0.75})`;
					ctx2d.beginPath();
					ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
					ctx2d.fill();
				}
			}

			// Initial ledge scan after mount
			scanLedges();

			let rafId = 0;
			let lastTs = 0;
			let elapsed = 0;
			let disposed = false;

			function tick(ts) {
				if (disposed) return;
				if (!document.hidden) {
					const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
					lastTs = ts;
					elapsed += dt;
					drawFrame(dt, elapsed);
				} else {
					lastTs = 0;
				}
				rafId = window.requestAnimationFrame(tick);
			}

			if (reducedMotion) {
				drawFrame(0, 0);
			} else if (typeof window.requestAnimationFrame === "function") {
				rafId = window.requestAnimationFrame(tick);
			}

			const scheduleScan = () => {
				needsScan = true;
			};
			const onResize = () => {
				resize();
				needsScan = true;
			};
			const onScroll = () => {
				needsScan = true;
			};
			window.addEventListener("resize", onResize, { passive: true });
			window.addEventListener("scroll", onScroll, { passive: true, capture: true });
			window.addEventListener("mousemove", onMouseMove, { passive: true });
			window.addEventListener("pointerdown", scheduleScan, { passive: true, capture: true });
			window.addEventListener("click", scheduleScan, { passive: true, capture: true });
			window.addEventListener("keydown", scheduleScan, { passive: true, capture: true });

			let observer = null;
			if (typeof MutationObserver === "function" && document.body) {
				observer = new MutationObserver((mutations) => {
					for (let i = 0; i < mutations.length; i++) {
						const target = mutations[i].target;
						if (target === scene || target === canvas) continue;
						needsScan = true;
						break;
					}
				});
				observer.observe(document.body, {
					childList: true,
					subtree: true,
					attributes: true,
					attributeFilter: ["class", "style", "data-state", "open", "hidden", "aria-hidden", "aria-expanded"]
				});
			}

			return () => {
				disposed = true;
				if (rafId && typeof window.cancelAnimationFrame === "function") {
					window.cancelAnimationFrame(rafId);
				}
				if (observer) observer.disconnect();
				window.removeEventListener("resize", onResize);
				window.removeEventListener("scroll", onScroll, true);
				window.removeEventListener("mousemove", onMouseMove);
				window.removeEventListener("pointerdown", scheduleScan, true);
				window.removeEventListener("click", scheduleScan, true);
				window.removeEventListener("keydown", scheduleScan, true);
				const docks = document.querySelectorAll('[data-dsh-winter-dock="1"]');
				for (let i = 0; i < docks.length; i++) delete docks[i].dataset.dshWinterDock;
				style.remove();
				scene.remove();
				canvas.remove();
			};
		}

		function apply(ctx) {
			ctx.effect(() => ctx.theme.overrideTokens(SOURCE, overrides()));
			ctx.effect(() => mountWinterAtmosphere());
		}

		exports.apply = apply;
		exports.inject = ["theme"];
		return module.exports;
	}
});
