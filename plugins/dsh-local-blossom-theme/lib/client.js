// Local Sakura Meadow light theme — browser half.
//
// Visual architecture (elevated from the Sakura Meadow painterly canvas engine):
//   1. #dsh-blossom-scene (z-index: 0, behind app root):
//        - Luminous sky gradient (#aed8f6 -> #d9effd -> #f2faff), warm overhead sun halo,
//          five softly drifting multi-lobe clouds, and a delicate white corner vignette.
//        - High-DPI continuous painterly meadow canvas (#dsh-blossom-meadow):
//          concave sunlit horizon tucked cleanly behind the composer zone, dappled light
//          patches, thousands of tiny cream-field stems & blooms melting seamlessly through
//          interleaved blue grass strokes into a deep periwinkle foreground dotted with
//          hundreds of small white wildflowers, clustered stemmed 5-petal white poppies with
//          golden centers, resting pink petals, horizon haze, and soft bottom/edge mist.
//        - Gently swaying left & right corner cherry-blossom SVG boughs with dual-tone bark,
//          soft pink watercolor glow, unopened rose buds, and multi-depth 5-petal sakura
//          flowers with warm cream hearts (both natively anchored & visible in top corners).
//   2. #dsh-blossom-leaves (z-index: 0, behind app root):
//        - Realistic gradient-shaded notched sakura petals spawning symmetrically from both
//          left & right corner branches (38% left, 38% right, 24% sky) with smooth 3D tumble,
//          sway, and feathered destination-out protection over chat text, boxes & popovers.
//   3. #dsh-blossom-settled (z-index: 9999, pointer-events: none):
//        - Real-time organic sakura petal accumulation along the top rims of the composer,
//          visible code blocks/cards, and bottom edge, with cursor breeze brushing, live 1:1
//          scroll lockstep (zero scroll drag), and strict popover/search occlusion guards.
window.__ModuleLoader__.load({
	id: "dsh-local-blossom-theme",
	factory: () => {
		var module = { exports: {} };
		var exports = module.exports;

		const SOURCE = "dsh-local-blossom-theme";
		const both = (value) => ({ light: value, dark: value });

		// Pure daylight light-theme palette (paired with DOM Light-Lock so switching
		// dsh to Dark Mode never alters the theme's light characteristics).
		const RAMPS = {
			"neutral-bluish": {
				"00": "#ffffff",
				50: "#f6faff",
				60: "#eef5fd",
				75: "#e4effb",
				100: "#d4e5f7",
				150: "#c0d7f0",
				200: "#a6c3e5",
				300: "#82a6d1",
				400: "#5d82b0",
				500: "#426490",
				600: "#304d73",
				700: "#223957",
				750: "#1b2f49",
				800: "#15253b",
				850: "#101d2f",
				875: "#0d1827",
				900: "#0a1320",
				950: "#070e18",
				1000: "#04080f"
			},
			neutral: {
				"00": "#ffffff",
				50: "#f7fafc",
				100: "#eef3f8",
				150: "#e2eaf3",
				200: "#d0dce9",
				250: "#bccbdd",
				300: "#9fb3ca",
				400: "#758ca8",
				500: "#546b87",
				550: "#445a75",
				600: "#364961",
				700: "#26364a",
				800: "#192536",
				850: "#131d2b",
				900: "#0d1520",
				1000: "#070c14"
			},
			// Sakura rose accent ramp harmonizing with falling petals
			deepseek: {
				50: "#fff1f6",
				100: "#ffe0ec",
				200: "#ffc2da",
				300: "#f798be",
				400: "#ec6ea0",
				450: "#da4d86",
				500: "#be326b",
				600: "#9e2256",
				"700-delete": "#801844",
				800: "#3d1629",
				900: "#240d19"
			}
		};

		const ALIASES = {
			// Clear daylight veil so sky, clouds, cherry branches, meadow & falling petals shine
			// vividly on both sides while cards, bubbles, code & composer stay crisp white.
			"--dsw-alias-bg-base": both("rgba(255, 255, 255, 0.44)"),
			"--dsw-alias-bg-layer-1": both("rgba(255, 255, 255, 0.94)"),
			"--dsw-alias-bg-layer-2": both("rgba(255, 255, 255, 0.97)"),
			"--dsw-alias-bg-layer-3": both("rgba(244, 249, 255, 0.98)"),
			"--dsw-alias-bg-document-preview": both("rgba(248, 251, 255, 0.97)"),
			"--dsw-alias-bg-module-platform": both("rgba(250, 252, 255, 0.96)"),
			"--dsw-alias-bg-multi-select": both("rgba(238, 245, 255, 0.97)"),
			"--dsw-alias-bg-overlay": both("rgba(255, 255, 255, 0.99)"),
			"--dsw-alias-bg-skeleton": both("rgba(34, 62, 104, 0.10)"),
			"--dsw-alias-bg-mask-drop": both("rgba(242, 248, 255, 0.84)"),
			"--dsw-alias-bg-document-selection": both("color-mix(in srgb, #ec6ea0 28%, transparent)"),
			"--dsw-alias-menu-surface-fill": both("rgba(255, 255, 255, 0.99)"),
			"--dsw-alias-menu-group-header-fill": both("rgba(244, 248, 255, 0.99)"),
			"--dsw-specific-input-major": both("rgba(255, 255, 255, 0.96)"),
			"--dsw-specific-login-input": both("rgba(255, 255, 255, 0.97)"),
			"--dsw-specific-selector": both("rgba(246, 250, 255, 0.97)"),
			"--dsw-specific-tip": both("rgba(244, 249, 255, 0.97)"),
			"--dsw-specific-sidebar-fill": both("rgba(247, 251, 255, 0.92)"),
			"--dsw-specific-sidebar-nav-item-active": both("rgba(220, 234, 252, 0.95)"),
			"--dsw-specific-sidebar-nav-item-active-accent": both("rgba(255, 224, 237, 0.92)"),
			"--dsw-specific-sidebar-nav-item-hover": both("rgba(234, 243, 255, 0.90)"),
			"--dsw-specific-bubble": both("rgba(255, 255, 255, 0.97)"),
			"--dsw-specific-bubble-highlight": both("rgba(240, 247, 255, 0.98)"),
			"--dsw-alias-toast-bg": both("rgba(20, 32, 49, 0.96)"),
			"--dsw-alias-tooltip-bg": both("rgba(20, 32, 49, 0.96)"),
			"--dsw-alias-switch-thumb": both("#ffffff"),

			// Crisp slate-blue hairline borders
			"--dsw-alias-border-l1": both("rgba(30, 56, 94, 0.13)"),
			"--dsw-alias-border-l2": both("rgba(30, 56, 94, 0.20)"),
			"--dsw-alias-border-l2-darkmode-thin": both("rgba(30, 56, 94, 0.20)"),
			"--dsw-alias-border-l3": both("rgba(30, 56, 94, 0.28)"),
			"--dsw-alias-border-l4": both("rgba(30, 56, 94, 0.38)"),

			// High-contrast deep ink typography so every label, caption & placeholder stays legible
			"--dsw-alias-label-primary": both("#0f1b2d"),
			"--dsw-alias-label-secondary": both("#24374f"),
			"--dsw-alias-label-tertiary": both("#3a506b"),
			"--dsw-alias-label-caption": both("#435b78"),
			"--dsw-alias-label-dimmed": both("#526a87"),
			"--dsw-alias-label-primary-bluish": both("#122642"),
			"--dsw-alias-label-deep-diving": both("#b52660"),
			"--dsw-alias-label-deep-diving-shimmer": both("color-mix(in srgb, #ec6ea0 45%, transparent)"),
			"--dsw-alias-label-contrast": both("#ffffff"),
			"--dsw-alias-label-white": both("#ffffff"),

			// Semantic status & feedback tokens (readable on light daylight surfaces in both modes)
			"--dsw-alias-state-success-primary": both("#16794b"),
			"--dsw-alias-state-success-secondary": both("rgba(22, 121, 75, 0.14)"),
			"--dsw-alias-state-success-tertiary": both("rgba(22, 121, 75, 0.09)"),
			"--dsw-alias-state-warning-primary": both("#a85d00"),
			"--dsw-alias-state-warning-secondary": both("rgba(168, 93, 0, 0.14)"),
			"--dsw-alias-state-warning-tertiary": both("rgba(168, 93, 0, 0.09)"),
			"--dsw-alias-state-error-primary": both("#c4253b"),
			"--dsw-alias-state-error-secondary": both("rgba(196, 37, 59, 0.14)"),
			"--dsw-alias-state-error-tertiary": both("rgba(196, 37, 59, 0.09)"),
			"--dsw-alias-state-info-primary": both("#1d4f9c"),
			"--dsw-alias-state-info-secondary": both("rgba(29, 79, 156, 0.14)"),
			"--dsw-alias-state-info-tertiary": both("rgba(29, 79, 156, 0.09)"),

			// Sakura rose & deep slate-blue interactive accents
			"--dsw-alias-brand-primary": both("#b52660"),
			"--dsw-alias-brand-primary-new-colorprimary-new-color": both("#b52660"),
			"--dsw-alias-link": both("#1d4f9c"),
			"--dsw-alias-state-business-primary": both("#b52660"),
			"--dsw-alias-state-business-tertiary": both("rgba(219, 81, 137, 0.14)"),
			"--dsw-alias-button-primary-fill": both("#234878"),
			"--dsw-alias-button-primary-hover": both("#1a3961"),
			"--dsw-alias-button-primary-dimmed": both("rgba(35, 72, 120, 0.28)"),
			"--dsw-alias-button-info-fill": both("#234878"),
			"--dsw-alias-button-info-hover": both("#1a3961"),

			// Buttons & interaction states (dark slate toolbar fills so icons stay clearly visible)
			"--dsw-alias-button-elevated-fill": both("rgba(255, 255, 255, 0.96)"),
			"--dsw-alias-button-floating-fill": both("rgba(255, 255, 255, 0.98)"),
			"--dsw-alias-button-floating-hover": both("rgba(238, 245, 255, 0.99)"),
			"--dsw-alias-button-ghost-active-fill": both("rgba(218, 232, 250, 0.90)"),
			"--dsw-alias-button-ghost-active-hover": both("rgba(200, 220, 246, 0.95)"),
			"--dsw-alias-button-ghost-active-border": both("rgba(62, 104, 166, 0.48)"),
			"--dsw-alias-button-contrast-fill": both("#162438"),
			"--dsw-alias-button-tool-bar-fill": both("rgba(32, 54, 82, 0.75)"),
			"--dsw-alias-button-tool-bar-hover": both("rgba(22, 39, 62, 0.90)"),
			"--dsw-alias-button-tool-bar-fill-invisible": both("rgba(32, 54, 82, 0.48)"),
			"--dsw-alias-interactive-bg-hover": both("rgba(35, 72, 120, 0.06)"),
			"--dsw-alias-interactive-bg-active": both("rgba(35, 72, 120, 0.12)"),
			"--dsw-alias-interactive-bg-hover-accent": both("rgba(219, 81, 137, 0.12)"),
			"--dsw-alias-interactive-bg-hover-solid": both("rgba(236, 244, 253, 0.96)"),

			// Markdown & code blocks — crisp light cards in both modes (DOM is locked to Light Mode)
			"--dsw-alias-markdown-code-block": both("rgba(246, 250, 255, 0.97)"),
			"--dsw-alias-markdown-code-block-banner": both("rgba(236, 244, 253, 0.98)"),
			"--dsw-alias-markdown-inline-code": both("rgba(236, 244, 253, 0.96)"),
			"--dsw-alias-markdown-citation": both("rgba(234, 242, 253, 0.96)"),
			"--dsw-alias-markdown-tag": both("rgba(236, 244, 253, 0.96)"),
			"--dsw-alias-markdown-placeholder": both("rgba(246, 250, 255, 0.96)"),
			"--dsw-alias-markdown-code-segment-unselected": both("rgba(238, 245, 254, 0.96)"),
			"--dsw-alias-markdown-code-segment-selected": both("rgba(255, 255, 255, 0.98)")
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

		const BLOSSOM_CSS = `
/* Luminous blue-to-white daylight sky behind the entire dsh app */
html, body {
	background-color: #d9effd !important;
	background-image: linear-gradient(180deg, #aed8f6 0%, #d9effd 36%, #f2faff 64%, #f7edd2 78%, #7d9cc9 90%, #4f6f9f 100%) !important;
	background-attachment: fixed !important;
	color: #0f1b2d;
	color-scheme: light !important;
}

/* App UI always paints above the scenery and falling pink petals */
#root, #app, [data-dsh-root] {
	position: relative;
	z-index: 1;
}

/* Fixed painterly scenery layer behind the app */
#dsh-blossom-scene {
	position: fixed;
	inset: 0;
	z-index: 0;
	pointer-events: none;
	overflow: hidden;
	user-select: none;
}

/* Warm overhead sunlight halo */
#dsh-blossom-scene .dsh-blossom-sun {
	position: absolute;
	left: 50%;
	top: -42vmax;
	width: 78vmax;
	height: 78vmax;
	transform: translateX(-50%);
	border-radius: 50%;
	pointer-events: none;
	background: radial-gradient(
		circle,
		rgba(255, 255, 255, 0.95) 0%,
		rgba(255, 252, 232, 0.56) 20%,
		rgba(255, 255, 255, 0.18) 42%,
		rgba(255, 255, 255, 0) 64%
	);
}

/* Soft drifting multi-lobe daylight clouds */
@keyframes dsh-blossom-cloud-drift {
	from { transform: translateX(-16px); }
	to { transform: translateX(22px); }
}

#dsh-blossom-scene .dsh-blossom-cloud {
	position: absolute;
	background: #ffffff;
	border-radius: 999px;
	opacity: 0.90;
	max-width: 60vw;
	filter: blur(2px);
	box-shadow: 34px 8px 0 -6px #ffffff, -36px 10px 0 -8px #ffffff, 10px -14px 0 -10px #ffffff;
	animation: dsh-blossom-cloud-drift 46s ease-in-out infinite alternate;
}
#dsh-blossom-scene .dsh-blossom-cloud.c1 { width: 190px; height: 44px; left: 6%; top: 8%; }
#dsh-blossom-scene .dsh-blossom-cloud.c2 { width: 250px; height: 54px; left: 34%; top: 4%; animation-duration: 58s; opacity: 0.84; }
#dsh-blossom-scene .dsh-blossom-cloud.c3 { width: 170px; height: 40px; right: 8%; top: 12%; animation-duration: 52s; }
#dsh-blossom-scene .dsh-blossom-cloud.c4 { width: 130px; height: 32px; left: 18%; top: 22%; animation-duration: 40s; opacity: 0.72; }
#dsh-blossom-scene .dsh-blossom-cloud.c5 { width: 150px; height: 34px; right: 25%; top: 25%; animation-duration: 44s; opacity: 0.68; }

/* Full-viewport continuous painterly meadow canvas (horizon sits cleanly behind the composer) */
#dsh-blossom-meadow {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	display: block;
	pointer-events: none;
}

/* Gently swaying corner cherry-blossom branches (both anchored cleanly in top corners) */
@keyframes dsh-blossom-sway-left {
	0%, 100% { transform: rotate(0deg) translateY(0px); }
	50% { transform: rotate(1.2deg) translateY(2px); }
}

@keyframes dsh-blossom-sway-right {
	0%, 100% { transform: rotate(0deg) translateY(0px); }
	50% { transform: rotate(-1.2deg) translateY(2px); }
}

#dsh-blossom-scene .dsh-blossom-branch {
	position: absolute;
	top: -12px;
	width: clamp(230px, 31vw, 390px);
	height: auto;
	overflow: visible;
	pointer-events: none;
}

#dsh-blossom-scene .dsh-blossom-branch.left {
	left: -16px;
	transform-origin: 0% 6%;
	animation: dsh-blossom-sway-left 8.8s ease-in-out infinite;
}

#dsh-blossom-scene .dsh-blossom-branch.right {
	right: -16px;
	transform-origin: 100% 6%;
	animation: dsh-blossom-sway-right 9.6s ease-in-out infinite;
}

/* Soft luminous corner vignette over the scenery */
#dsh-blossom-scene .dsh-blossom-vignette {
	position: absolute;
	inset: 0;
	pointer-events: none;
	background: radial-gradient(
		ellipse 118% 92% at 50% 46%,
		rgba(255, 255, 255, 0) 56%,
		rgba(255, 255, 255, 0.30) 84%,
		rgba(255, 255, 255, 0.64) 100%
	);
}

@media (prefers-reduced-motion: reduce) {
	#dsh-blossom-scene .dsh-blossom-cloud,
	#dsh-blossom-scene .dsh-blossom-branch {
		animation: none !important;
	}
}

/* Falling notched sakura petals canvas: behind the app, zero pointer interference */
#dsh-blossom-leaves {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	z-index: 0;
	pointer-events: none;
}

/* Settled petal accumulation on top rims of UI ledges + cursor breeze gusts */
#dsh-blossom-settled {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	z-index: 9999;
	pointer-events: none;
}

/* Keep the outer bottom dock transparent so the painterly meadow shines right behind the composer */
[data-dsh-blossom-dock="1"] {
	background: transparent !important;
	backdrop-filter: none !important;
	-webkit-backdrop-filter: none !important;
}

/* Bottom status bar below the composer: soft luminous mist wash so metrics stay effortless to read over the meadow */
[data-dsh-blossom-statusbar="1"] {
	background: linear-gradient(180deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.82)) !important;
	backdrop-filter: blur(6px);
	-webkit-backdrop-filter: blur(6px);
	color: #16263d !important;
	text-shadow: 0 1px 4px rgba(255, 255, 255, 0.85);
}

/* Keep the composer text box itself crisp frosted white so typing & controls stay 100% readable over the meadow */
[data-dsh-blossom-composer="1"] {
	background: rgba(255, 255, 255, 0.95) !important;
	backdrop-filter: blur(10px);
	-webkit-backdrop-filter: blur(10px);
	color: #0f1b2d !important;
}

/* Floating menus, model pickers, popovers & dropdowns: prevent dark-mode translucent gray surfaces */
[role="menu"],
[role="listbox"],
[data-radix-menu-content],
[data-dsh-blossom-surface="1"] {
	background-color: rgba(255, 255, 255, 0.97) !important;
	color: #0f1b2d !important;
	border-color: rgba(30, 56, 94, 0.16) !important;
	backdrop-filter: blur(14px) !important;
	-webkit-backdrop-filter: blur(14px) !important;
}


/* Delicate sakura-pink scrollbars */
::-webkit-scrollbar-thumb {
	background: rgba(226, 108, 156, 0.34) !important;
	border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
	background: rgba(212, 74, 130, 0.56) !important;
}
`;

		function createRng(initialSeed) {
			let s = initialSeed;
			return () => {
				s = (s * 16807) % 2147483647;
				return (s - 1) / 2147483646;
			};
		}

		/**
		 * Builds a rich corner cherry-blossom SVG branch with dual-tone bark,
		 * soft pink watercolor halo behind clusters, unopened buds, and multi-depth
		 * five-petal sakura flowers with warm cream hearts.
		 * When mirror=true, mirrors natively inside viewBox 0..380 so CSS right-corner
		 * positioning and sway animation never shift off-screen.
		 */
		function buildBranchSVG(side, seedVal) {
			const rand = createRng(seedVal);
			const mirror = side === "right";
			const clusters = [
				[58, 26, 46], [148, 52, 52], [228, 96, 48], [292, 42, 42],
				[138, 122, 40], [268, 150, 36], [96, 66, 42], [338, 52, 32],
				[196, 70, 40], [24, 54, 34]
			];
			const pinks = ["#f6a8c1", "#f28bb0", "#f9c3d4", "#efa0ba", "#fbd3e0", "#e87ea4"];

			let auras = "";
			let flowers = "";
			let buds = "";

			for (let ci = 0; ci < clusters.length; ci++) {
				const c = clusters[ci];
				auras += `<circle cx="${c[0]}" cy="${c[1]}" r="${(c[2] * 1.05).toFixed(1)}" fill="url(#dsh-blossom-aura-${side})"/>`;

				for (let i = 0; i < 19; i++) {
					const a = rand() * Math.PI * 2;
					const r = Math.sqrt(rand()) * c[2];
					const cx = c[0] + Math.cos(a) * r;
					const cy = c[1] + Math.sin(a) * r * 0.72;
					const size = 6.2 + rand() * 9.8;
					const color = pinks[Math.floor(rand() * pinks.length)];
					const rot = (rand() * 360).toFixed(0);
					const op = (0.62 + rand() * 0.36).toFixed(2);
					let petals = "";
					for (let p = 0; p < 5; p++) {
						petals += `<ellipse cx="0" cy="${(-size * 0.55).toFixed(1)}" rx="${(size * 0.42).toFixed(1)}" ry="${(size * 0.62).toFixed(1)}" transform="rotate(${p * 72})" fill="${color}"/>`;
					}
					const heartR = (size * 0.17).toFixed(1);
					flowers += `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot})" opacity="${op}">${petals}<circle r="${heartR}" fill="#fff3c9"/></g>`;
				}

				// Delicate unopened rose buds around outer edge of each cluster
				for (let b = 0; b < 4; b++) {
					const a = rand() * Math.PI * 2;
					const r = (0.55 + rand() * 0.55) * c[2];
					const bx = (c[0] + Math.cos(a) * r).toFixed(1);
					const by = (c[1] + Math.sin(a) * r * 0.75).toFixed(1);
					const br = (2.1 + rand() * 1.8).toFixed(1);
					buds += `<circle cx="${bx}" cy="${by}" r="${br}" fill="#e66b98" opacity="0.82"/>`;
				}
			}

			const innerTransform = mirror ? ` transform="translate(380 0) scale(-1 1)"` : "";
			return `
<svg class="dsh-blossom-branch ${side}" data-blossom-canopy="1" data-canopy-side="${side}" data-canopy-weight="4.0" viewBox="0 0 380 230" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<radialGradient id="dsh-blossom-aura-${side}" cx="50%" cy="50%" r="50%">
			<stop offset="0%" stop-color="#f69ebe" stop-opacity="0.28"/>
			<stop offset="68%" stop-color="#fbd2e0" stop-opacity="0.12"/>
			<stop offset="100%" stop-color="#fbd2e0" stop-opacity="0"/>
		</radialGradient>
	</defs>
	<g${innerTransform}>
		${auras}
		<path d="M-10 6 C70 22 150 48 216 92 M40 -6 C84 34 118 78 136 128 M150 44 C196 52 240 50 282 36 M216 92 C248 112 268 138 278 168" fill="none" stroke="#5a4038" stroke-width="11" stroke-linecap="round"/>
		<path d="M-10 4 C70 20 150 46 216 90 M150 42 C196 50 240 48 282 34" fill="none" stroke="#7a584d" stroke-width="3.6" stroke-linecap="round" opacity="0.72"/>
		<path d="M96 30 C130 62 150 96 156 132 M282 36 C312 30 338 34 360 48" fill="none" stroke="#5a4038" stroke-width="6" stroke-linecap="round"/>
		${flowers}
		${buds}
	</g>
</svg>`;
		}

		/**
		 * Paints the continuous painterly Sakura Meadow field onto a full-viewport
		 * high-DPI canvas, with the concave horizon nestled cleanly behind the bottom
		 * composer zone so it never crowds chat text above while framing the composer
		 * in sunlit cream blooms, interleaved blue grass, white poppies & pink petals.
		 */
		function drawPainterlyMeadow(meadowCanvas, composerTopRatio) {
			const mctx = meadowCanvas.getContext("2d");
			if (!mctx) return;
			const rand = createRng(20261210);
			const pick = (arr) => arr[Math.floor(rand() * arr.length)];

			const W = window.innerWidth || 1280;
			const H = window.innerHeight || 800;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			meadowCanvas.width = Math.floor(W * dpr);
			meadowCanvas.height = Math.floor(H * dpr);
			mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			mctx.clearRect(0, 0, W, H);

			// Keep the concave horizon gently behind the composer (~72% down by default,
			// or right behind the detected composer top edge so chat lines stay over clean sky)
			const baseHorizon = composerTopRatio
				? Math.min(0.79, Math.max(0.67, composerTopRatio - 0.045))
				: 0.725;
			const horizonBase = H * baseHorizon;
			const transBase = H * Math.min(0.89, baseHorizon + 0.115);

			function horizonAt(x) {
				const u = (x / W) * 2 - 1;
				return horizonBase - u * u * H * 0.032 + Math.sin(x * 0.004 + 1.7) * 2;
			}
			function transAt(x) {
				const u = (x / W) * 2 - 1;
				return (
					transBase +
					u * u * H * 0.010 +
					Math.sin(x * 0.006) * 6 +
					Math.sin(x * 0.017 + 2) * 3.5 +
					Math.sin(x * 0.0031 + 0.6) * 5
				);
			}
			function groundPath(topAt, lift) {
				mctx.beginPath();
				mctx.moveTo(-4, topAt(0) + lift);
				for (let x = 0; x <= W; x += 14) mctx.lineTo(x, topAt(x) + lift);
				mctx.lineTo(W + 4, topAt(W) + lift);
				mctx.lineTo(W + 4, H + 4);
				mctx.lineTo(-4, H + 4);
				mctx.closePath();
			}

			// 1. Base wash: sunlit cream at horizon deepening through sage into periwinkle blue
			const base = mctx.createLinearGradient(0, horizonBase - H * 0.04, 0, H);
			base.addColorStop(0, "#fdf8e8");
			base.addColorStop(0.32, "#f4e8c9");
			base.addColorStop(0.50, "#dddcc4");
			base.addColorStop(0.62, "#9db2cb");
			base.addColorStop(0.80, "#6d8cb4");
			base.addColorStop(1, "#4c6c99");
			groundPath(horizonAt, 0);
			mctx.fillStyle = base;
			mctx.fill();

			// 2. Dappled sunlight & shadow patches so no stretch reads as flat color
			for (let lp = 0; lp < 42; lp++) {
				const lx = rand() * W;
				const ly = horizonAt(lx) + rand() * (H - horizonAt(lx));
				const lr = 55 + rand() * 175;
				const light = rand() < 0.62;
				const lg = mctx.createRadialGradient(lx, ly, 0, lx, ly, lr);
				lg.addColorStop(0, light ? "rgba(255,252,238,0.16)" : "rgba(52,76,112,0.13)");
				lg.addColorStop(1, "rgba(255,252,238,0)");
				mctx.fillStyle = lg;
				mctx.beginPath();
				mctx.ellipse(lx, ly, lr, lr * 0.42, 0, 0, Math.PI * 2);
				mctx.fill();
			}

			// 3. Far field: thousands of fine stems and wildflower blossom heads
			const stemColors = ["#b7a77f", "#8d9a8b", "#7c8da3", "#c9b98f", "#6f7f92", "#a79a72"];
			const headColors = ["#ffffff", "#fff8e2", "#fdf3d7", "#eef2f8", "#ffffff", "#f7ead0"];
			const farCount = Math.min(4400, Math.round((W * H) / 300));
			mctx.lineCap = "round";
			for (let i = 0; i < farCount; i++) {
				const fx = rand() * W;
				const top = horizonAt(fx);
				const trans = transAt(fx);
				const t = Math.pow(rand(), 0.82);
				const fy = top + 2 + t * (trans - top + H * 0.025);
				const stemH = 2 + t * 7 + rand() * 3;
				const lean = (rand() - 0.5) * 4;
				mctx.globalAlpha = 0.22 + rand() * 0.38;
				mctx.strokeStyle = pick(stemColors);
				mctx.lineWidth = 0.7 + t * 0.85;
				mctx.beginPath();
				mctx.moveTo(fx, fy);
				mctx.lineTo(fx + lean, fy - stemH);
				mctx.stroke();
				if (rand() < 0.86) {
					const hr = 1.0 + t * 2.4 + rand() * 0.9;
					mctx.globalAlpha = 0.55 + rand() * 0.45;
					mctx.fillStyle = pick(headColors);
					mctx.beginPath();
					mctx.ellipse(fx + lean, fy - stemH, hr, hr * 0.78, 0, 0, Math.PI * 2);
					mctx.fill();
				}
			}
			mctx.globalAlpha = 1;

			// 4. Seamless melt: interleaved blue grass strokes across the transition (zero hard edge)
			const blueStems = ["#5d7fa8", "#47679c", "#7d9cc9", "#3c5a86", "#8fa9c9"];
			const fringeCount = Math.min(3200, Math.round((W * H) / 420));
			for (let f = 0; f < fringeCount; f++) {
				const bx = rand() * W;
				const bt = transAt(bx);
				const spread = (rand() + rand() + rand() - 1.5) / 1.5;
				const by = bt + spread * H * 0.075 + H * 0.015;
				const bh = 6 + rand() * 15;
				mctx.globalAlpha = 0.30 + rand() * 0.50;
				mctx.strokeStyle = pick(blueStems);
				mctx.lineWidth = 0.8 + rand() * 1.1;
				mctx.beginPath();
				mctx.moveTo(bx, by + bh * 0.4);
				mctx.quadraticCurveTo(bx + (rand() - 0.5) * 5, by, bx + (rand() - 0.5) * 8, by - bh * 0.6);
				mctx.stroke();
			}
			mctx.globalAlpha = 1;

			// 5. Deepening periwinkle-blue foreground wash
			const blue = mctx.createLinearGradient(0, transBase, 0, H);
			blue.addColorStop(0, "rgba(125,156,201,0.14)");
			blue.addColorStop(0.28, "rgba(109,140,180,0.55)");
			blue.addColorStop(0.58, "rgba(93,127,178,0.95)");
			blue.addColorStop(1, "#47679c");
			groundPath(transAt, H * 0.008);
			mctx.fillStyle = blue;
			mctx.fill();

			// 6. Fine painterly foreground grass blades
			const grassColors = ["#33496e", "#47679c", "#5d7fb2", "#2e4468", "#7d9cc9", "#40597f"];
			const grassCount = Math.min(3600, Math.round((W * H) / 380));
			for (let gI = 0; gI < grassCount; gI++) {
				const gx = rand() * W;
				const gt = transAt(gx);
				const depth = Math.pow(rand(), 0.72);
				const gy = gt + H * 0.015 + depth * (H - gt);
				const gh = 8 + depth * 36 + rand() * 7;
				const glea = (rand() - 0.5) * 11;
				mctx.globalAlpha = 0.28 + rand() * 0.50;
				mctx.strokeStyle = pick(grassColors);
				mctx.lineWidth = 0.8 + depth * 1.05;
				mctx.beginPath();
				mctx.moveTo(gx, gy);
				mctx.quadraticCurveTo(gx + glea * 0.4, gy - gh * 0.6, gx + glea, gy - gh);
				mctx.stroke();
				if (rand() < 0.16) {
					mctx.globalAlpha = 0.50 + rand() * 0.40;
					mctx.fillStyle = pick(headColors);
					mctx.beginPath();
					mctx.ellipse(gx + glea, gy - gh, 1.1 + depth * 1.7, 0.9 + depth * 1.3, 0, 0, Math.PI * 2);
					mctx.fill();
				}
			}
			mctx.globalAlpha = 1;

			// 7. Hundreds of small 4-petal white wildflowers across the blue meadow
			const smallCount = Math.min(540, Math.round(W * 0.48));
			for (let sI = 0; sI < smallCount; sI++) {
				const sx = rand() * W;
				const st = transAt(sx);
				const sDepth = Math.pow(rand(), 0.8);
				const sy = st + H * 0.012 + sDepth * (H - st - 4);
				const sr = 1.3 + sDepth * 3.2;
				mctx.globalAlpha = 0.65 + rand() * 0.35;
				mctx.fillStyle = pick(headColors);
				for (let sp = 0; sp < 4; sp++) {
					const sa = (sp * Math.PI) / 2 + rand() * 0.5;
					mctx.beginPath();
					mctx.ellipse(
						sx + Math.cos(sa) * sr * 0.62,
						sy + Math.sin(sa) * sr * 0.45,
						sr * 0.62,
						sr * 0.46,
						sa,
						0,
						Math.PI * 2
					);
					mctx.fill();
				}
				mctx.fillStyle = "#e3d3a4";
				mctx.beginPath();
				mctx.arc(sx, sy, sr * 0.3, 0, Math.PI * 2);
				mctx.fill();
			}
			mctx.globalAlpha = 1;

			// 8. Clustered stemmed 5-petal white poppies sorted back-to-front
			function drawPoppy(x, y, size, alpha) {
				mctx.globalAlpha = alpha;
				mctx.strokeStyle = "rgba(46,66,98,0.75)";
				mctx.lineWidth = Math.max(1, size * 0.09);
				mctx.beginPath();
				mctx.moveTo(x + size * 0.25, y + size * 2.2);
				mctx.quadraticCurveTo(x - size * 0.15, y + size * 1.15, x, y + size * 0.35);
				mctx.stroke();
				mctx.fillStyle = "rgba(52,76,112,0.13)";
				mctx.beginPath();
				mctx.ellipse(x + size * 0.18, y + size * 0.42, size * 0.85, size * 0.30, 0, 0, Math.PI * 2);
				mctx.fill();
				for (let p = 0; p < 5; p++) {
					const ang = -Math.PI / 2 + p * ((Math.PI * 2) / 5) + (rand() - 0.5) * 0.35;
					const px = x + Math.cos(ang) * size * 0.52;
					const py = y + Math.sin(ang) * size * 0.40;
					mctx.fillStyle = p % 2 ? "#fffdf4" : "#f4f6fa";
					mctx.strokeStyle = "rgba(120,140,170,0.28)";
					mctx.lineWidth = 0.7;
					mctx.beginPath();
					mctx.ellipse(px, py, size * 0.58, size * 0.44, ang, 0, Math.PI * 2);
					mctx.fill();
					mctx.stroke();
				}
				mctx.fillStyle = "#d9c58f";
				mctx.beginPath();
				mctx.arc(x, y, size * 0.24, 0, Math.PI * 2);
				mctx.fill();
				mctx.fillStyle = "rgba(90,74,44,0.80)";
				for (let d = 0; d < 5; d++) {
					mctx.beginPath();
					mctx.arc(
						x + (rand() - 0.5) * size * 0.3,
						y + (rand() - 0.5) * size * 0.3,
						Math.max(0.6, size * 0.045),
						0,
						Math.PI * 2
					);
					mctx.fill();
				}
				mctx.globalAlpha = 1;
			}

			const poppies = [];
			const clustersN = Math.max(10, Math.min(22, Math.round(W / 74)));
			for (let cI = 0; cI < clustersN; cI++) {
				const cx = rand() * W;
				const cDepth = Math.pow(rand(), 1.12);
				const cy = transAt(cx) + H * 0.02 + cDepth * (H - transAt(cx) - H * 0.04);
				const inCluster = 2 + Math.floor(rand() * 4);
				for (let q = 0; q < inCluster; q++) {
					const qx = cx + (rand() - 0.5) * (44 + cDepth * 86);
					const qy = cy + (rand() - 0.5) * (10 + cDepth * 26);
					poppies.push({
						x: qx,
						y: qy,
						size: 3.0 + cDepth * 11.2 + rand() * 2.8,
						alpha: 0.88 + rand() * 0.12
					});
				}
			}
			poppies.sort((a, b) => a.y - b.y);
			for (let i = 0; i < poppies.length; i++) {
				drawPoppy(poppies[i].x, poppies[i].y, poppies[i].size, poppies[i].alpha);
			}

			// 9. Fallen pink sakura petals resting naturally in the meadow grass
			const fallenPinks = ["#f2a0bc", "#ec87ab", "#f7bfd2", "#e87ea4"];
			for (let fp = 0; fp < 95; fp++) {
				const fpx = rand() * W;
				const fpy = transAt(fpx) + rand() * (H - transAt(fpx));
				mctx.globalAlpha = 0.38 + rand() * 0.42;
				mctx.fillStyle = pick(fallenPinks);
				mctx.beginPath();
				mctx.ellipse(fpx, fpy, 2.5 + rand() * 3.5, 1.5 + rand() * 2.0, rand() * Math.PI, 0, Math.PI * 2);
				mctx.fill();
			}
			mctx.globalAlpha = 1;

			// 10. Soft horizon haze + luminous bottom mist (keeps bottom status bar crisp) + edge fade
			const haze = mctx.createLinearGradient(0, horizonBase - H * 0.05, 0, horizonBase + H * 0.055);
			haze.addColorStop(0, "rgba(255,255,255,0)");
			haze.addColorStop(0.45, "rgba(255,255,255,0.44)");
			haze.addColorStop(1, "rgba(255,255,255,0)");
			mctx.fillStyle = haze;
			mctx.fillRect(0, horizonBase - H * 0.05, W, H * 0.105);

			const fadeBottom = mctx.createLinearGradient(0, H * 0.87, 0, H);
			fadeBottom.addColorStop(0, "rgba(255,255,255,0)");
			fadeBottom.addColorStop(0.50, "rgba(255,255,255,0.58)");
			fadeBottom.addColorStop(1, "rgba(255,255,255,0.92)");
			mctx.fillStyle = fadeBottom;
			mctx.fillRect(0, H * 0.87, W, H * 0.13);

			const sides = ["left", "right"];
			for (let si = 0; si < sides.length; si++) {
				const side = sides[si];
				const x0 = side === "left" ? 0 : W;
				const x1 = side === "left" ? W * 0.11 : W * 0.89;
				const fade = mctx.createLinearGradient(x0, 0, x1, 0);
				fade.addColorStop(0, "rgba(255,255,255,0.36)");
				fade.addColorStop(1, "rgba(255,255,255,0)");
				mctx.fillStyle = fade;
				mctx.fillRect(Math.min(x0, x1), horizonBase - H * 0.06, W * 0.11, H);
			}
		}

		function mountBlossomAtmosphere() {
			if (typeof document === "undefined" || typeof window === "undefined") {
				return () => {};
			}

			// 1. Stylesheet
			const style = document.createElement("style");
			style.dataset.dshBlossom = "css";
			style.textContent = BLOSSOM_CSS;
			document.head.appendChild(style);

			// 2. Painterly scenery layer (sun halo, drifting clouds, full-canvas meadow, both corner cherry branches, vignette)
			const scene = document.createElement("div");
			scene.id = "dsh-blossom-scene";
			scene.setAttribute("aria-hidden", "true");
			scene.innerHTML =
				'<div class="dsh-blossom-sun"></div>' +
				'<div class="dsh-blossom-cloud c1"></div>' +
				'<div class="dsh-blossom-cloud c2"></div>' +
				'<div class="dsh-blossom-cloud c3"></div>' +
				'<div class="dsh-blossom-cloud c4"></div>' +
				'<div class="dsh-blossom-cloud c5"></div>' +
				'<canvas id="dsh-blossom-meadow"></canvas>' +
				buildBranchSVG("left", 11) +
				buildBranchSVG("right", 29) +
				'<div class="dsh-blossom-vignette"></div>';
			document.body.prepend(scene);

			const meadowCanvas = scene.querySelector("#dsh-blossom-meadow");

			// 3. Falling notched sakura petals canvas (behind app root, masked tightly over chat text & boxes)
			const canvas = document.createElement("canvas");
			canvas.id = "dsh-blossom-leaves";
			canvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(canvas);

			// 4. Settled petal accumulation canvas (top rims of composer/cards/ground + cursor gusts)
			const settledCanvas = document.createElement("canvas");
			settledCanvas.id = "dsh-blossom-settled";
			settledCanvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(settledCanvas);

			const ctx2d = canvas.getContext ? canvas.getContext("2d") : null;
			const settledCtx = settledCanvas.getContext ? settledCanvas.getContext("2d") : null;
			if (!ctx2d || !settledCtx) {
				return () => {
					style.remove();
					scene.remove();
					canvas.remove();
					settledCanvas.remove();
				};
			}

			const reducedMotion =
				typeof window.matchMedia === "function" &&
				window.matchMedia("(prefers-reduced-motion: reduce)").matches;

			let width = window.innerWidth || 1280;
			let height = window.innerHeight || 800;
			let dpr = Math.min(window.devicePixelRatio || 1, 2);
			let lastMeadowComposerRatio = 0;

			function resize() {
				width = window.innerWidth || 1280;
				height = window.innerHeight || 800;
				dpr = Math.min(window.devicePixelRatio || 1, 2);
				canvas.width = Math.floor(width * dpr);
				canvas.height = Math.floor(height * dpr);
				ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
				settledCanvas.width = Math.floor(width * dpr);
				settledCanvas.height = Math.floor(height * dpr);
				settledCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
				if (meadowCanvas) drawPainterlyMeadow(meadowCanvas, lastMeadowComposerRatio);
			}
			resize();

			// -----------------------------------------------------------------
			// Ledge-accumulation banks & DOM occlusion / protection tracker
			// -----------------------------------------------------------------
			const BIN_PX = 8;
			const bankMap = new WeakMap();
			let groundBank = null;
			let activeLedges = [];
			let activeOccluders = [];
			let protectedEls = [];

			function createBank(spanPx, maxDepth, maxItems) {
				const count = Math.max(8, Math.ceil(spanPx / BIN_PX) + 1);
				return {
					heights: new Float32Array(count),
					count,
					maxDepth,
					maxItems,
					items: []
				};
			}

			function getOrResizeBank(el, spanPx, maxDepth, maxItems) {
				let bank = el ? bankMap.get(el) : groundBank;
				const needed = Math.max(8, Math.ceil(spanPx / BIN_PX) + 1);
				if (!bank) {
					bank = createBank(spanPx, maxDepth, maxItems);
					if (el) bankMap.set(el, bank);
					else groundBank = bank;
					return bank;
				}
				if (Math.abs(bank.count - needed) > 2) {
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
					bank.maxItems = maxItems;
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
					if (rect.width >= 240 && rect.width <= width * 0.92 && rect.height >= 40 && rect.height <= 320) {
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

			function scanDOM() {
				if (typeof document.querySelectorAll !== "function" || typeof window.getComputedStyle !== "function") {
					return;
				}

				// 0. Collect visible floating popovers, menus, listboxes, search bars, portals & dialogs FIRST
				const occluders = [];
				const occSeen = new Set();
				const occSelectors = [
					'[role="dialog"]',
					'[role="menu"]',
					'[role="listbox"]',
					'[role="search"]',
					'[data-radix-popper-content-wrapper]',
					'[data-floating-ui-portal]',
					'[class*="popover" i]',
					'[class*="dropdown" i]',
					'[class*="modal" i]',
					'[class*="menu" i]',
					'[class*="floating" i]',
					'[class*="popup" i]',
					'[class*="search" i]'
				].join(", ");

				function isDarkOrMuddyBg(bg) {
					if (!bg || bg === "transparent" || bg === "none") return false;
					const m = bg.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/);
					if (!m) return false;
					const a = m[4] !== undefined ? parseFloat(m[4]) : 1;
					if (a < 0.08) return false;
					const avg = (parseFloat(m[1]) + parseFloat(m[2]) + parseFloat(m[3])) / 3;
					return avg < 205;
				}

				function considerOccluder(el, fromPortal) {
					if (!el || el.nodeType !== 1 || occSeen.has(el)) return;
					const tag = el.tagName;
					if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META") return;
					if (el.id === "dsh-blossom-scene" || el.id === "dsh-blossom-leaves" || el.id === "dsh-blossom-settled" || el.id === "root" || el.id === "app") return;
					if (el.hasAttribute && el.hasAttribute("data-dsh-root")) return;
					occSeen.add(el);
					const rect = el.getBoundingClientRect();
					if (rect.width < 100 || rect.height < 44) return;
					if (rect.width > width * 0.92 && rect.height > height * 0.92) return;
					if (rect.height > height * 0.85 && rect.left <= 8) return;
					if (rect.right < 0 || rect.left > width || rect.bottom < 0 || rect.top > height) return;
					const cs = window.getComputedStyle(el);
					if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.12 || cs.pointerEvents === "none") return;
					const z = parseInt(cs.zIndex, 10);
					const isFloating = cs.position === "fixed" || cs.position === "absolute" || (!Number.isNaN(z) && z >= 10);
					const hasSurface = !isTransparentBg(cs.backgroundColor) || (cs.boxShadow && cs.boxShadow !== "none") || (cs.backdropFilter && cs.backdropFilter !== "none");
					const isSemantic = typeof el.matches === "function" && el.matches('[role="dialog"], [role="menu"], [role="listbox"], [role="search"], [data-radix-popper-content-wrapper]');
					if (isSemantic || (isFloating && hasSurface) || (fromPortal && hasSurface)) {
						occluders.push(el);
						const role = el.getAttribute ? el.getAttribute("role") : "";
						if (
							tag !== "BUTTON" &&
							tag !== "A" &&
							role !== "tooltip" &&
							role !== "status" &&
							el.dataset &&
							el.dataset.dshBlossomSurface !== "1" &&
							isDarkOrMuddyBg(cs.backgroundColor)
						) {
							el.dataset.dshBlossomSurface = "1";
						}
					}
				}

				function walkPortal(rootEl, depth) {
					if (!rootEl || rootEl.nodeType !== 1 || depth > 4) return;
					considerOccluder(rootEl, true);
					const kids = rootEl.children;
					if (!kids) return;
					for (let i = 0; i < kids.length; i++) walkPortal(kids[i], depth + 1);
				}

				const matchedOcc = document.querySelectorAll(occSelectors);
				for (let i = 0; i < matchedOcc.length; i++) considerOccluder(matchedOcc[i], false);
				if (document.body && document.body.children) {
					for (let i = 0; i < document.body.children.length; i++) {
						const child = document.body.children[i];
						if (!child || child.id === "root" || child.id === "app" || child.id === "dsh-blossom-scene" || child.id === "dsh-blossom-leaves" || child.id === "dsh-blossom-settled") continue;
						if (child.hasAttribute && child.hasAttribute("data-dsh-root")) continue;
						walkPortal(child, 0);
					}
				}
				activeOccluders = occluders;

				// 1. Tight protected boxes & text blocks (never huge transparent wrappers)
				const protFound = [];
				const protSeen = new Set();

				function addProtected(el, pad) {
					if (!el || el.nodeType !== 1 || protSeen.has(el)) return;
					const tag = el.tagName;
					if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META" || tag === "HTML" || tag === "BODY") return;
					if (el.id === "dsh-blossom-scene" || el.id === "dsh-blossom-leaves" || el.id === "dsh-blossom-settled" || el.id === "root" || el.id === "app") return;
					if (el.hasAttribute && el.hasAttribute("data-dsh-root")) return;
					const rect = el.getBoundingClientRect();
					if (rect.width < 24 || rect.height < 14) return;
					if (rect.width > width * 0.72 && rect.height > height * 0.52) return;
					if (rect.right < 0 || rect.left > width || rect.bottom < 0 || rect.top > height) return;
					const cs = window.getComputedStyle(el);
					if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.08) return;
					protSeen.add(el);
					const radius = Math.min(20, Math.max(6, parseFloat(cs.borderTopLeftRadius) || 10));
					protFound.push({ el, pad, radius });
				}

				for (let i = 0; i < activeOccluders.length; i++) addProtected(activeOccluders[i], 8);

				// 2. Accumulation ledges (composer top rim, visible code blocks/cards, bottom edge)
				const ledgeFound = [];
				const ledgeSeen = new Set();
				const composerBoxes = [];

				function isTopEdgeVisible(el, rect) {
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

				function tryAddLedge(el, priority, isHero) {
					if (!el || ledgeSeen.has(el)) return;
					if (el.id === "dsh-blossom-scene" || el.id === "dsh-blossom-leaves" || el.id === "dsh-blossom-settled") return;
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

					if (priority < 100) {
						for (let c = 0; c < composerBoxes.length; c++) {
							const cb = composerBoxes[c];
							const horizOverlap = Math.min(rect.right, cb.right) - Math.max(rect.left, cb.left) > 16;
							if (horizOverlap && rect.top >= cb.top - 16) return;
						}
						if (!isTopEdgeVisible(el, rect)) return;
					}

					ledgeSeen.add(el);
					const br = Math.min(20, Math.max(4, parseFloat(cs.borderTopLeftRadius) || 10));
					const maxDepth = isHero ? 14 : 10;
					const maxItems = isHero ? 72 : 42;
					if (priority === 100) {
						composerBoxes.push({ left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom });
					}
					let scrollParent = null;
					if (!isHero) {
						let sp = el.parentElement;
						while (sp && sp !== document.body && sp !== document.documentElement) {
							const oy = window.getComputedStyle(sp).overflowY;
							if (oy === "auto" || oy === "scroll" || oy === "hidden" || oy === "clip") {
								scrollParent = sp;
								break;
							}
							sp = sp.parentElement;
						}
					}
					const left = Math.max(0, rect.left);
					const right = Math.min(width, rect.right);
					ledgeFound.push({
						el,
						scrollParent,
						left,
						right,
						top: rect.top,
						width: right - left,
						height: rect.height,
						radius: br,
						priority,
						isHero,
						isGround: false,
						visible: true,
						bank: getOrResizeBank(el, rect.width, maxDepth, maxItems)
					});
				}

				// Composer + transparent outer bottom dock
				const inputs = document.querySelectorAll('textarea, [contenteditable="true"], [role="textbox"]');
				let detectedComposerRatio = 0;
				for (let i = 0; i < inputs.length; i++) {
					const wrapper = findComposerWrapper(inputs[i]);
					if (wrapper && wrapper.dataset && wrapper.dataset.dshBlossomComposer !== "1") {
						wrapper.dataset.dshBlossomComposer = "1";
					}
					addProtected(wrapper, 8);
					tryAddLedge(wrapper, 100, true);
					if (wrapper && wrapper.getBoundingClientRect) {
						const wr = wrapper.getBoundingClientRect();
						if (wr.top > height * 0.55 && wr.top < height * 0.92) {
							detectedComposerRatio = wr.top / Math.max(1, height);
						}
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
						if (dock && dock.dataset && dock.dataset.dshBlossomDock !== "1") {
							dock.dataset.dshBlossomDock = "1";
						}
						const sib = dock && dock.nextElementSibling;
						if (sib && sib.getBoundingClientRect) {
							const sr = sib.getBoundingClientRect();
							if (sr.height > 0 && sr.height <= 64 && sr.bottom >= height - 16 && sib.dataset) {
								delete sib.dataset.dshBlossomDock;
								sib.dataset.dshBlossomStatusbar = "1";
							}
						}
					}
				}

				// If composer vertical position shifted significantly, gently re-anchor meadow horizon behind it
				if (
					meadowCanvas &&
					detectedComposerRatio > 0 &&
					Math.abs(detectedComposerRatio - lastMeadowComposerRatio) > 0.04
				) {
					lastMeadowComposerRatio = detectedComposerRatio;
					drawPainterlyMeadow(meadowCanvas, lastMeadowComposerRatio);
				}

				// Actual visible chat boxes, code blocks, cards & sidebars (never huge transparent wrappers)
				const boxSelectors = [
					"aside",
					"nav",
					"article",
					"pre",
					"blockquote",
					"table",
					'[class*="sidebar" i]',
					'[class*="bubble" i]',
					'[class*="markdown" i]',
					'[class*="prose" i]',
					'[class*="card" i]'
				].join(", ");
				const boxes = document.querySelectorAll(boxSelectors);
				for (let i = 0; i < boxes.length && protFound.length < 140; i++) {
					const el = boxes[i];
					const rect = el.getBoundingClientRect();
					if (rect.width < 48 || rect.height < 20) continue;
					if (rect.width > width * 0.68 && rect.height > height * 0.52) continue;
					const cs = window.getComputedStyle(el);
					const hasBorder = (parseFloat(cs.borderTopWidth) || 0) >= 0.5;
					const hasBg = !isTransparentBg(cs.backgroundColor);
					const tag = el.tagName;
					if (hasBg || hasBorder || tag === "PRE" || tag === "BLOCKQUOTE" || tag === "TABLE" || tag === "ASIDE") {
						addProtected(el, 6);
					}

					if (ledgeFound.length < 40 && rect.width >= 140 && rect.height >= 40 && rect.top >= 36 && rect.top <= height - 30) {
						if (tag !== "ASIDE" && tag !== "NAV") {
							const br = parseFloat(cs.borderTopLeftRadius) || 0;
							if (br >= 6 && (hasBorder || hasBg)) {
								tryAddLedge(el, 30, false);
							}
						}
					}
				}

				// Individual visible text blocks (paragraphs, headings, list items)
				const textNodes = document.querySelectorAll("main p, main li, main h1, main h2, main h3, main h4, [role='main'] p, [role='main'] li");
				for (let i = 0; i < textNodes.length && protFound.length < 220; i++) {
					const el = textNodes[i];
					if (protSeen.has(el)) continue;
					if (!el.textContent || el.textContent.trim().length === 0) continue;
					addProtected(el, 6);
				}

				protectedEls = protFound;

				// Sort & deduplicate accumulation ledges (cap 10 + bottom viewport edge)
				ledgeFound.sort((a, b) => b.priority - a.priority || b.width - a.width);
				const deduped = [];
				for (let i = 0; i < ledgeFound.length && deduped.length < 10; i++) {
					const cand = ledgeFound[i];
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

				deduped.push({
					el: null,
					scrollParent: null,
					left: 0,
					right: width,
					top: height,
					width,
					height: 0,
					radius: 0,
					priority: 10,
					isHero: false,
					isGround: true,
					visible: true,
					bank: getOrResizeBank(null, width, 10, 110)
				});

				activeLedges = deduped;
			}

			// -----------------------------------------------------------------
			// Realistic notched sakura petals spawning symmetrically from BOTH sides
			// -----------------------------------------------------------------
			const rand = (min, max) => min + Math.random() * (max - min);
			const PETAL_SHADES = [
				{ base: "#fbd3e0", tip: "#ec87ab", vein: "#c94f7c" },
				{ base: "#f9c3d4", tip: "#e87ea4", vein: "#c24472" },
				{ base: "#ffe2ec", tip: "#f2a0bc", vein: "#cf5b87" },
				{ base: "#f7bfd2", tip: "#df6896", vein: "#b83a68" },
				{ base: "#f9d2df", tip: "#ef95b4", vein: "#c94f7c" }
			];

			const gustLeaves = [];

			function makePetalParticle(scattered, forcedZone) {
				// Guaranteed symmetrical spawning: 38% left branch, 38% right branch, 24% open sky
				const zoneRoll = forcedZone !== undefined ? forcedZone : Math.random();
				let x;
				let side;
				if (zoneRoll < 0.38) {
					side = "left";
					x = rand(8, Math.max(120, width * 0.27));
				} else if (zoneRoll < 0.76) {
					side = "right";
					x = width - rand(8, Math.max(120, width * 0.27));
				} else {
					side = "sky";
					x = rand(width * 0.14, width * 0.86);
				}

				const shade = PETAL_SHADES[Math.floor(Math.random() * PETAL_SHADES.length)];
				const driftDir = side === "left" ? rand(2, 14) : side === "right" ? rand(-14, -2) : rand(-8, 8);
				return {
					x,
					y: scattered ? rand(0, height) : rand(-14, Math.min(130, height * 0.18)),
					size: rand(5.5, 11.5),
					vy: rand(20, 44),
					vx: driftDir,
					swayPhase: rand(0, Math.PI * 2),
					swaySpeed: rand(0.55, 1.25),
					swayAmp: rand(14, 30),
					rot: rand(0, Math.PI * 2),
					rotSpeed: rand(-1.3, 1.3),
					flipPhase: rand(0, Math.PI * 2),
					flipSpeed: rand(1.1, 2.4),
					alpha: rand(0.64, 0.96),
					base: shade.base,
					tip: shade.tip,
					vein: shade.vein,
					age: 0,
					life: rand(16, 28)
				};
			}

			let particles = [];
			function seedParticles() {
				const count = Math.round(Math.min(82, Math.max(46, width / 17)));
				particles = [];
				for (let i = 0; i < count; i++) {
					// Alternate left / right / sky during initial seed so both sides are immediately full
					const mod = i % 5;
					const forced = mod === 0 || mod === 1 ? 0.15 : mod === 2 || mod === 3 ? 0.55 : 0.88;
					particles.push(makePetalParticle(true, forced));
				}
			}
			seedParticles();

			function depositLeaf(ledge, p) {
				const bank = ledge.bank;
				const inset = ledge.isGround ? 0 : Math.min(ledge.radius * 0.45, 8);
				const usableW = Math.max(12, ledge.width - inset * 2);
				const relX = p.x - (ledge.left + inset);
				if (relX < 0 || relX > usableW) return;

				const u = relX / usableW;
				const idx = Math.min(bank.count - 1, Math.max(0, Math.round((p.x - ledge.left) / BIN_PX)));
				const edgeCap = ledge.isGround ? 1.0 : Math.pow(Math.sin(u * Math.PI), 0.42);
				const localMax = bank.maxDepth * Math.max(0.22, edgeCap);

				const currentH = bank.heights[idx];
				const kernel = [0.22, 0.58, 1.0, 0.58, 0.22];
				const bump = 1.35;
				for (let k = -2; k <= 2; k++) {
					const bi = idx + k;
					if (bi < 0 || bi >= bank.count) continue;
					const bu = bi / (bank.count - 1);
					const bCap = ledge.isGround ? 1.0 : Math.pow(Math.sin(bu * Math.PI), 0.42);
					const bMax = bank.maxDepth * Math.max(0.22, bCap);
					bank.heights[bi] = Math.min(bMax, bank.heights[bi] + bump * kernel[k + 2]);
				}

				const yOff = Math.min(localMax, currentH + rand(0.4, 1.8));
				const restRot = (Math.random() < 0.5 ? Math.PI * 0.5 : -Math.PI * 0.5) + rand(-0.46, 0.46);
				bank.items.push({
					u,
					yOff,
					size: p.size * rand(0.76, 0.94),
					rot: restRot,
					base: p.base,
					tip: p.tip,
					vein: p.vein,
					alpha: Math.min(0.96, p.alpha + 0.05)
				});
				if (bank.items.length > bank.maxItems) {
					bank.items.shift();
				}
			}

			/**
			 * Draws a realistic notched sakura petal with base-to-tip rose gradient,
			 * 3D tumble foreshortening, and delicate rose center vein.
			 */
			function drawSakuraPetal(ctx, p, scaleXOverride) {
				const s = p.size;
				const flip = scaleXOverride !== undefined ? scaleXOverride : Math.cos(p.flipPhase);
				const scaleX = scaleXOverride !== undefined ? scaleXOverride : Math.max(0.18, Math.abs(flip));

				ctx.save();
				ctx.translate(p.x, p.y);
				ctx.rotate(p.rot);
				ctx.scale(scaleX, 1);
				ctx.globalAlpha = p.alpha * (scaleXOverride !== undefined ? 1 : 0.64 + 0.36 * Math.abs(flip));

				const grad = ctx.createLinearGradient(0, s, 0, -s);
				grad.addColorStop(0, p.base);
				grad.addColorStop(1, p.tip);
				ctx.fillStyle = grad;

				ctx.beginPath();
				ctx.moveTo(0, s);
				ctx.bezierCurveTo(s * 0.84, s * 0.35, s * 0.70, -s * 0.55, s * 0.32, -s * 0.92);
				ctx.quadraticCurveTo(s * 0.12, -s * 0.60, 0, -s * 0.56);
				ctx.quadraticCurveTo(-s * 0.12, -s * 0.60, -s * 0.32, -s * 0.92);
				ctx.bezierCurveTo(-s * 0.70, -s * 0.55, -s * 0.84, s * 0.35, 0, s);
				ctx.closePath();
				ctx.fill();

				ctx.globalAlpha *= 0.38;
				ctx.strokeStyle = p.vein;
				ctx.lineWidth = Math.max(0.7, s * 0.085);
				ctx.lineCap = "round";
				ctx.beginPath();
				ctx.moveTo(0, s * 0.78);
				ctx.quadraticCurveTo(s * 0.10, 0, 0, -s * 0.45);
				ctx.stroke();

				ctx.restore();
			}

			function drawLedgeAccumulation(ledge) {
				const bank = ledge.bank;
				if (!bank || bank.items.length === 0) return;

				const inset = ledge.isGround ? 0 : Math.min(ledge.radius * 0.45, 8);
				const startX = ledge.left + inset;
				const usableW = Math.max(12, ledge.width - inset * 2);
				const baseY = ledge.top + (ledge.isGround ? -1 : 0.5);

				const h = bank.heights;
				const n = bank.count;
				let maxH = 0;
				for (let i = 0; i < n; i++) if (h[i] > maxH) maxH = h[i];
				if (maxH >= 1.2) {
					settledCtx.save();
					settledCtx.beginPath();
					settledCtx.moveTo(startX, baseY);
					for (let i = 0; i < n; i++) {
						const x = startX + (i / (n - 1)) * usableW;
						const y = baseY - h[i] * 0.56;
						if (i === 0) {
							settledCtx.lineTo(x, y);
						} else {
							const prevX = startX + ((i - 1) / (n - 1)) * usableW;
							const prevY = baseY - h[i - 1] * 0.56;
							settledCtx.quadraticCurveTo(prevX, prevY, (prevX + x) * 0.5, (prevY + y) * 0.5);
						}
					}
					settledCtx.lineTo(startX + usableW, baseY);
					settledCtx.closePath();
					const grad = settledCtx.createLinearGradient(0, baseY - maxH, 0, baseY + 1);
					grad.addColorStop(0, "rgba(255, 208, 228, 0.46)");
					grad.addColorStop(1, "rgba(232, 122, 168, 0.28)");
					settledCtx.fillStyle = grad;
					settledCtx.fill();
					settledCtx.restore();
				}

				for (let i = 0; i < bank.items.length; i++) {
					const item = bank.items[i];
					drawSakuraPetal(
						settledCtx,
						{
							x: startX + item.u * usableW,
							y: baseY - item.yOff,
							size: item.size,
							rot: item.rot,
							base: item.base,
							tip: item.tip,
							vein: item.vein,
							alpha: item.alpha
						},
						0.80
					);
				}
			}

			function fillRoundedRect(ctx, x, y, w, h, r) {
				const cr = Math.min(r, w * 0.5, h * 0.5);
				ctx.beginPath();
				ctx.moveTo(x + cr, y);
				ctx.arcTo(x + w, y, x + w, y + h, cr);
				ctx.arcTo(x + w, y + h, x, y + h, cr);
				ctx.arcTo(x, y + h, x, y, cr);
				ctx.arcTo(x, y, x + w, y, cr);
				ctx.closePath();
				ctx.fill();
			}

			// Cursor breeze: swirls falling petals in open space AND brushes accumulated petals off ledges
			let mouseX = -9999;
			let mouseY = -9999;
			let mouseActive = false;

			function onMouseMove(e) {
				const mx = e.clientX;
				const my = e.clientY;
				mouseX = mx;
				mouseY = my;
				mouseActive = true;

				if (activeOccluders.length > 0 && isPointInOccluder(mx, my)) return;
				for (let l = 0; l < activeLedges.length; l++) {
					const ledge = activeLedges[l];
					if (!ledge.visible) continue;
					if (mx < ledge.left - 8 || mx > ledge.right + 8) continue;
					if (Math.abs(my - ledge.top) > 24) continue;

					const bank = ledge.bank;
					const inset = ledge.isGround ? 0 : Math.min(ledge.radius * 0.45, 8);
					const startX = ledge.left + inset;
					const usableW = Math.max(12, ledge.width - inset * 2);

					const idx = Math.round((mx - ledge.left) / BIN_PX);
					for (let k = -3; k <= 3; k++) {
						const bi = idx + k;
						if (bi < 0 || bi >= bank.count) continue;
						const factor = 1 - Math.abs(k) / 4;
						bank.heights[bi] = Math.max(0, bank.heights[bi] - 2.2 * factor);
					}

					for (let i = bank.items.length - 1; i >= 0; i--) {
						const item = bank.items[i];
						const ix = startX + item.u * usableW;
						if (Math.abs(ix - mx) <= 28) {
							bank.items.splice(i, 1);
							if (gustLeaves.length < 48) {
								gustLeaves.push({
									x: ix,
									y: ledge.top - item.yOff,
									vx: rand(-55, 55),
									vy: rand(-74, -24),
									size: item.size,
									rot: item.rot,
									rotSpeed: rand(-4.5, 4.5),
									flipPhase: rand(0, Math.PI * 2),
									flipSpeed: rand(4, 7),
									base: item.base,
									tip: item.tip,
									vein: item.vein,
									alpha: item.alpha,
									life: 1.0
								});
							}
						}
					}
				}
			}
			function onMouseLeave() {
				mouseActive = false;
			}

			let scanTimer = 0;
			let needsScan = true;
			let scrollingUntil = 0;

			function drawFrame(dt, elapsed) {
				ctx2d.clearRect(0, 0, width, height);
				settledCtx.clearRect(0, 0, width, height);

				const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
				const isScrolling = nowMs < scrollingUntil;

				scanTimer += dt;
				if (!isScrolling && ((needsScan && scanTimer >= 0.14) || scanTimer >= 0.65)) {
					needsScan = false;
					scanTimer = 0;
					scanDOM();
				}

				// Live-sync ledge coordinates every frame so settled petals stay locked 1:1 during scroll/overscroll
				let heroTop = height;
				for (let l = 0; l < activeLedges.length; l++) {
					const ledge = activeLedges[l];
					if (ledge.isGround) {
						ledge.visible = true;
						continue;
					}
					if (!ledge.el || !ledge.el.isConnected) {
						ledge.visible = false;
						continue;
					}
					const r = ledge.el.getBoundingClientRect();
					ledge.left = Math.max(0, r.left);
					ledge.right = Math.min(width, r.right);
					ledge.top = r.top;
					ledge.width = Math.max(0, ledge.right - ledge.left);
					ledge.height = r.height;
					if (ledge.isHero) {
						heroTop = Math.min(heroTop, r.top);
						ledge.visible = ledge.width >= 60 && r.top >= 24 && r.top <= height - 12;
					} else {
						let vis = ledge.width >= 60 && r.top >= 28 && r.top < heroTop - 16;
						if (vis && ledge.scrollParent && ledge.scrollParent.isConnected) {
							const pr = ledge.scrollParent.getBoundingClientRect();
							if (r.top < pr.top + 8 || r.top > pr.bottom - 8) vis = false;
						}
						ledge.visible = vis;
					}
				}

				const liveRects = [];
				for (let i = 0; i < protectedEls.length; i++) {
					const item = protectedEls[i];
					if (!item.el || !item.el.isConnected) continue;
					const r = item.el.getBoundingClientRect();
					if (r.width < 20 || r.height < 12) continue;
					if (r.width > width * 0.72 && r.height > height * 0.52) continue;
					if (r.right < 0 || r.left > width || r.bottom < 0 || r.top > height) continue;
					liveRects.push({
						left: r.left - item.pad,
						top: r.top - item.pad,
						width: r.width + item.pad * 2,
						height: r.height + item.pad * 2,
						radius: item.radius
					});
				}

				const wind = Math.sin(elapsed * 0.22) * 11 + Math.cos(elapsed * 0.09) * 6;

				// 1. Advance & draw falling notched sakura petals on background canvas
				for (let i = 0; i < particles.length; i++) {
					const p = particles[i];
					if (dt > 0) {
						const prevY = p.y;
						p.age += dt;
						p.swayPhase += dt * p.swaySpeed;
						p.flipPhase += dt * p.flipSpeed;
						p.rot += dt * p.rotSpeed;

						let gustX = p.vx + wind * 0.65 + Math.cos(p.swayPhase) * p.swayAmp * 0.52;

						if (mouseActive) {
							const dx = p.x - mouseX;
							const dy = p.y - mouseY;
							const d2 = dx * dx + dy * dy;
							if (d2 > 4 && d2 < 8100) {
								const d = Math.sqrt(d2);
								const push = (1 - d / 90) * 48;
								gustX += (dx / d) * push;
								p.y += (dy / d) * push * 0.35 * dt;
							}
						}

						p.x += gustX * dt;
						p.y += p.vy * dt;

						// Wrap gently across horizontal viewport edges so neither side ever thins out
						if (p.x < -28) p.x = width + 20;
						if (p.x > width + 28) p.x = -20;

						// Check landing & accumulation on visible UI ledges
						let landed = false;
						for (let l = 0; l < activeLedges.length; l++) {
							const ledge = activeLedges[l];
							if (!ledge.visible) continue;
							if (isScrolling && !ledge.isHero && !ledge.isGround) continue;
							if (p.x < ledge.left + 6 || p.x > ledge.right - 6) continue;
							const bank = ledge.bank;
							const bi = Math.min(bank.count - 1, Math.max(0, Math.round((p.x - ledge.left) / BIN_PX)));
							const surfaceY = ledge.top - bank.heights[bi];
							if (prevY <= surfaceY + 4 && p.y >= surfaceY - 1) {
								if (activeOccluders.length > 0 && isPointInOccluder(p.x, surfaceY)) continue;
								if (ledge.isGround || Math.random() < 0.72) {
									depositLeaf(ledge, p);
									particles[i] = makePetalParticle(false);
									landed = true;
									break;
								}
							}
						}
						if (landed) continue;

						if (p.y > height + 18 || p.age > p.life) {
							particles[i] = makePetalParticle(false);
							continue;
						}
					}

					drawSakuraPetal(ctx2d, p);
				}

				// 2. Strictly erase any falling petal inside protected chat text blocks, bubbles,
				// code blocks, composer, sidebar, or popovers using feathered destination-out.
				if (liveRects.length > 0) {
					ctx2d.save();
					ctx2d.globalCompositeOperation = "destination-out";
					ctx2d.fillStyle = "#000000";
					ctx2d.shadowColor = "#000000";
					ctx2d.shadowBlur = 10;
					for (let i = 0; i < liveRects.length; i++) {
						const r = liveRects[i];
						fillRoundedRect(ctx2d, r.left, r.top, r.width, r.height, r.radius);
					}
					ctx2d.restore();
				}

				// 3. Draw accumulated sakura petal piles on all currently visible UI ledges
				for (let l = 0; l < activeLedges.length; l++) {
					if (!activeLedges[l].visible) continue;
					drawLedgeAccumulation(activeLedges[l]);
				}

				// 4. Advance & draw cursor-brushed swirling petals
				for (let i = gustLeaves.length - 1; i >= 0; i--) {
					const g = gustLeaves[i];
					if (dt > 0) {
						g.x += g.vx * dt;
						g.y += g.vy * dt;
						g.vy += 65 * dt;
						g.rot += g.rotSpeed * dt;
						g.flipPhase += g.flipSpeed * dt;
						g.life -= dt * 1.15;
					}
					if (g.life <= 0) {
						gustLeaves.splice(i, 1);
						continue;
					}
					const prevAlpha = g.alpha;
					g.alpha = prevAlpha * Math.max(0, g.life);
					drawSakuraPetal(settledCtx, g);
					g.alpha = prevAlpha;
				}

				// 5. Cleanly erase settled petals behind any open floating popovers/menus/search bars
				if (activeOccluders.length > 0) {
					settledCtx.save();
					settledCtx.globalCompositeOperation = "destination-out";
					settledCtx.fillStyle = "#000000";
					for (let o = 0; o < activeOccluders.length; o++) {
						const el = activeOccluders[o];
						if (!el || !el.isConnected) continue;
						const r = el.getBoundingClientRect();
						if (r.width < 80 || r.height < 40) continue;
						settledCtx.fillRect(r.left - 3, r.top - 3, r.width + 6, r.height + 6);
					}
					settledCtx.restore();
				}
			}

			scanDOM();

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
			const onScroll = () => {
				scrollingUntil = (typeof performance !== "undefined" ? performance.now() : Date.now()) + 220;
				needsScan = true;
			};
			let resizeTimer = null;
			const onResize = () => {
				clearTimeout(resizeTimer);
				resizeTimer = setTimeout(() => {
					resize();
					seedParticles();
					needsScan = true;
					if (reducedMotion) drawFrame(0, 0);
				}, 100);
			};

			window.addEventListener("resize", onResize, { passive: true });
			window.addEventListener("scroll", onScroll, { passive: true, capture: true });
			window.addEventListener("mousemove", onMouseMove, { passive: true });
			window.addEventListener("mouseleave", onMouseLeave, { passive: true });
			window.addEventListener("pointerdown", scheduleScan, { passive: true, capture: true });
			window.addEventListener("click", scheduleScan, { passive: true, capture: true });
			window.addEventListener("keydown", scheduleScan, { passive: true, capture: true });

			let observer = null;
			if (typeof MutationObserver === "function" && document.body) {
				observer = new MutationObserver((mutations) => {
					for (let i = 0; i < mutations.length; i++) {
						const target = mutations[i].target;
						if (target === scene || target === canvas || target === settledCanvas) continue;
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
				clearTimeout(resizeTimer);
				if (rafId && typeof window.cancelAnimationFrame === "function") {
					window.cancelAnimationFrame(rafId);
				}
				if (observer) observer.disconnect();
				window.removeEventListener("resize", onResize);
				window.removeEventListener("scroll", onScroll, true);
				window.removeEventListener("mousemove", onMouseMove);
				window.removeEventListener("mouseleave", onMouseLeave);
				window.removeEventListener("pointerdown", scheduleScan, true);
				window.removeEventListener("click", scheduleScan, true);
				window.removeEventListener("keydown", scheduleScan, true);
				const docks = document.querySelectorAll('[data-dsh-blossom-dock="1"]');
				for (let i = 0; i < docks.length; i++) delete docks[i].dataset.dshBlossomDock;
				const statusbars = document.querySelectorAll('[data-dsh-blossom-statusbar="1"]');
				for (let i = 0; i < statusbars.length; i++) delete statusbars[i].dataset.dshBlossomStatusbar;
				const surfaces = document.querySelectorAll('[data-dsh-blossom-surface="1"]');
				for (let i = 0; i < surfaces.length; i++) delete surfaces[i].dataset.dshBlossomSurface;
				const composers = document.querySelectorAll('[data-dsh-blossom-composer="1"]');
				for (let i = 0; i < composers.length; i++) delete composers[i].dataset.dshBlossomComposer;
				style.remove();
				scene.remove();
				canvas.remove();
				settledCanvas.remove();
			};
		}

		/**
		 * Locks the DOM into Light Mode while Sakura Meadow is active so switching
		 * dsh to Dark Mode never alters the theme's white surfaces, menus, or badges.
		 * Restores original attributes/classes cleanly on plugin unload.
		 */
		function mountLightLock() {
			if (typeof document === "undefined") return () => {};

			const DARK_ATTRS = ["data-theme", "data-color-scheme", "data-mode"];
			const BOOL_DARK_ATTRS = ["data-ds-dark-theme", "data-dark-mode", "data-dark"];
			const DARK_CLASSES = ["dark", "theme-dark", "ds-dark", "dark-theme", "dsh-dark"];

			const saved = new Map();
			let locking = false;

			function record(el) {
				if (!saved.has(el)) {
					saved.set(el, { attrs: new Map(), removedClasses: new Set(), addedClasses: new Set() });
				}
				return saved.get(el);
			}

			function enforceLightOn(el) {
				if (!el || el.nodeType !== 1) return;
				for (let i = 0; i < DARK_ATTRS.length; i++) {
					const attr = DARK_ATTRS[i];
					const val = el.getAttribute(attr);
					if (val && val.toLowerCase() === "dark") {
						const rec = record(el);
						if (!rec.attrs.has(attr)) rec.attrs.set(attr, val);
						el.setAttribute(attr, "light");
					}
				}
				for (let i = 0; i < BOOL_DARK_ATTRS.length; i++) {
					const attr = BOOL_DARK_ATTRS[i];
					if (el.hasAttribute(attr)) {
						const rec = record(el);
						if (!rec.attrs.has(attr)) rec.attrs.set(attr, el.getAttribute(attr));
						el.removeAttribute(attr);
					}
				}
				if (el.classList) {
					let removedDark = false;
					for (let i = 0; i < DARK_CLASSES.length; i++) {
						const cls = DARK_CLASSES[i];
						if (el.classList.contains(cls)) {
							const rec = record(el);
							rec.removedClasses.add(cls);
							el.classList.remove(cls);
							removedDark = true;
						}
					}
					if (removedDark && !el.classList.contains("light")) {
						const rec = record(el);
						rec.addedClasses.add("light");
						el.classList.add("light");
					}
				}
			}

			function enforceAll() {
				if (locking) return;
				locking = true;
				try {
					enforceLightOn(document.documentElement);
					enforceLightOn(document.body);
					const nested = document.querySelectorAll(
						'[data-theme="dark"], [data-color-scheme="dark"], [data-mode="dark"], [data-ds-dark-theme], .dark'
					);
					for (let i = 0; i < nested.length; i++) {
						enforceLightOn(nested[i]);
					}
				} finally {
					locking = false;
				}
			}

			enforceAll();

			let lockObserver = null;
			if (typeof MutationObserver === "function" && document.documentElement) {
				lockObserver = new MutationObserver((mutations) => {
					if (locking) return;
					locking = true;
					try {
						for (let i = 0; i < mutations.length; i++) {
							const m = mutations[i];
							if (m.type === "attributes") {
								enforceLightOn(m.target);
							} else if (m.type === "childList" && m.addedNodes) {
								for (let j = 0; j < m.addedNodes.length; j++) {
									const node = m.addedNodes[j];
									if (node && node.nodeType === 1) {
										enforceLightOn(node);
									}
								}
							}
						}
					} finally {
						locking = false;
					}
				});
				lockObserver.observe(document.documentElement, {
					attributes: true,
					subtree: true,
					attributeFilter: ["class", "data-theme", "data-color-scheme", "data-mode", "data-ds-dark-theme", "data-dark-mode", "data-dark"]
				});
				if (document.body) {
					lockObserver.observe(document.body, { childList: true });
				}
			}

			return () => {
				if (lockObserver) lockObserver.disconnect();
				for (const [el, rec] of saved.entries()) {
					if (!el || !el.isConnected) continue;
					for (const [attr, prev] of rec.attrs.entries()) {
						if (prev === null || prev === undefined) el.removeAttribute(attr);
						else el.setAttribute(attr, prev);
					}
					if (el.classList) {
						for (const cls of rec.addedClasses) el.classList.remove(cls);
						for (const cls of rec.removedClasses) el.classList.add(cls);
					}
				}
				saved.clear();
			};
		}

		function apply(ctx) {
			ctx.effect(() => mountLightLock());
			ctx.effect(() => ctx.theme.overrideTokens(SOURCE, overrides()));
			ctx.effect(() => mountBlossomAtmosphere());
		}

		exports.apply = apply;
		exports.inject = ["theme"];
		return module.exports;
	}
});
