// Sakura Meadow theme — browser half.
//
// A bright, airy light theme in the spirit of a lone figure resting in an
// endless flower field under a wide blue sky: soft clouds drift overhead,
// a cream-and-blue meadow rolls along the bottom of the window, and
// pink leaves fall
// gently from slim cherry branches in the top corners.
//
// The one hard rule: leaves never obstruct the chat. The scenery and the
// falling-leaf canvas live BEHIND the app (z-index 0, app root z-index 1),
// and every surface that carries letters — chat bubbles, the composer,
// code blocks, menus — is near-opaque white, so falling leaves drift
// through the sky and margins but never cross text. Leaves may come to
// rest and gather just above the top ledges of those boxes, drawn on a
// small foreground canvas with the leaf body in the margin above the
// box and only its tip touching the border — on the box, never over
// its letters, so readability is untouched.
//
//   - Token layer: white and sky-tinted surfaces, deep navy text, a
//     sakura-pink accent for actions and a clear sky blue for links.
//     Both colour modes stay light, as requested; the dark preference
//     gets a slightly deeper twilight meadow.
//   - Scenery: drifting clouds, corner cherry branches, a two-band
//     flower meadow (cream far field, blue near field with white
//     poppies and soft-focus foreground blooms).
//   - Leaves: canvas pink leaves spawn from the corner branches, sway
//     and flip on a gentle breeze, and settle among the meadow flowers.
//     Animation pauses when the tab is hidden and honours
//     prefers-reduced-motion with a single static frame.
//   - Lifecycle: tokens, styles, scenery, canvas and listeners are all
//     torn down cleanly on plugin unload/HMR.
window.__ModuleLoader__.load({
	id: "dsh-local-sakura-theme",
	factory: () => {
		var module = { exports: {} };
		var exports = module.exports;

		const SOURCE = "dsh-local-sakura-theme";
		const both = (value) => ({ light: value, dark: value });

		const RAMPS = {
			// Sky-tinted neutrals: surfaces and labels
			"neutral-bluish": {
				"00": "#ffffff",
				50: "#f4f9fd",
				60: "#eaf3fb",
				75: "#dfeef9",
				100: "#cfe4f4",
				150: "#b9d4ec",
				200: "#9dbede",
				300: "#7ea3cc",
				400: "#5f83b0",
				500: "#476a94",
				600: "#355476",
				700: "#27425e",
				750: "#20364e",
				800: "#1a2c40",
				850: "#142336",
				875: "#101d2e",
				900: "#0c1726",
				950: "#08111c",
				1000: "#050b13"
			},
			neutral: {
				"00": "#ffffff",
				50: "#f4f9fd",
				100: "#eaf3fb",
				150: "#e2eef8",
				200: "#d3e4f2",
				250: "#c2d8ec",
				300: "#a9c6e0",
				400: "#7ea3cc",
				500: "#5f83b0",
				550: "#4f7099",
				600: "#3f5d81",
				700: "#2c4766",
				800: "#1a2c40",
				850: "#142336",
				900: "#0c1726",
				1000: "#060d16"
			},
			// Sakura pink accent ramp (the falling leaves)
			deepseek: {
				50: "#fff0f5",
				100: "#ffd9e6",
				200: "#ffb3cc",
				300: "#ff8fb5",
				400: "#f76fa0",
				450: "#ec4f8a",
				500: "#d6336c",
				600: "#b51e56",
				"700-delete": "#961745",
				800: "#4a1428",
				900: "#2e0d1a"
			}
		};

		const ALIASES = {
			// Page background stays translucent so sky, meadow and falling
			// leaves show through; anything carrying letters is near-opaque
			// white so leaves never cross text. The dark preference keeps
			// the same light meadow, deepened a touch toward twilight.
			"--dsw-alias-bg-base": { light: "rgba(238, 247, 253, 0.55)", dark: "rgba(214, 231, 246, 0.62)" },
			"--dsw-alias-bg-layer-1": { light: "rgba(255, 255, 255, 0.90)", dark: "rgba(250, 252, 255, 0.92)" },
			"--dsw-alias-bg-layer-2": { light: "rgba(255, 255, 255, 0.95)", dark: "rgba(255, 255, 255, 0.96)" },
			"--dsw-alias-bg-layer-3": { light: "rgba(244, 249, 253, 0.96)", dark: "rgba(238, 246, 252, 0.96)" },
			"--dsw-alias-bg-document-preview": { light: "rgba(234, 243, 251, 0.94)", dark: "rgba(226, 238, 249, 0.94)" },
			"--dsw-alias-bg-module-platform": { light: "rgba(240, 247, 252, 0.92)", dark: "rgba(232, 242, 250, 0.92)" },
			"--dsw-alias-bg-multi-select": { light: "rgba(234, 243, 251, 0.95)", dark: "rgba(226, 238, 249, 0.95)" },
			"--dsw-alias-bg-overlay": { light: "rgba(223, 238, 249, 0.96)", dark: "rgba(211, 229, 244, 0.96)" },
			"--dsw-alias-bg-skeleton": { light: "rgba(39, 66, 94, 0.07)", dark: "rgba(39, 66, 94, 0.08)" },
			"--dsw-alias-bg-mask-drop": { light: "rgba(238, 247, 253, 0.78)", dark: "rgba(226, 238, 249, 0.80)" },
			"--dsw-alias-bg-document-selection": {
				light: "color-mix(in srgb, #7ea3cc 30%, transparent)",
				dark: "color-mix(in srgb, #7ea3cc 32%, transparent)"
			},
			"--dsw-alias-menu-surface-fill": { light: "rgba(255, 255, 255, 0.97)", dark: "rgba(255, 255, 255, 0.97)" },
			"--dsw-alias-menu-group-header-fill": { light: "rgba(244, 249, 253, 0.98)", dark: "rgba(240, 247, 252, 0.98)" },
			"--dsw-specific-input-major": { light: "rgba(255, 255, 255, 0.98)", dark: "rgba(255, 255, 255, 0.98)" },
			"--dsw-specific-login-input": { light: "rgba(248, 251, 254, 0.95)", dark: "rgba(248, 251, 254, 0.95)" },
			"--dsw-specific-selector": { light: "rgba(240, 247, 252, 0.94)", dark: "rgba(236, 245, 251, 0.94)" },
			"--dsw-specific-tip": { light: "rgba(234, 243, 251, 0.96)", dark: "rgba(230, 241, 249, 0.96)" },
			"--dsw-specific-sidebar-fill": { light: "rgba(238, 247, 253, 0.82)", dark: "rgba(226, 238, 249, 0.86)" },
			"--dsw-specific-sidebar-nav-item-active": { light: "rgba(207, 228, 244, 0.90)", dark: "rgba(199, 222, 242, 0.92)" },
			"--dsw-specific-sidebar-nav-item-active-accent": { light: "rgba(185, 212, 236, 0.94)", dark: "rgba(178, 206, 233, 0.94)" },
			"--dsw-specific-sidebar-nav-item-hover": { light: "rgba(223, 238, 249, 0.82)", dark: "rgba(214, 231, 246, 0.84)" },
			"--dsw-specific-bubble": { light: "rgba(255, 255, 255, 0.97)", dark: "rgba(255, 255, 255, 0.97)" },
			"--dsw-specific-bubble-highlight": { light: "rgba(234, 243, 251, 0.97)", dark: "rgba(228, 240, 250, 0.97)" },
			"--dsw-alias-toast-bg": { light: "rgba(32, 54, 78, 0.96)", dark: "rgba(32, 54, 78, 0.96)" },
			"--dsw-alias-tooltip-bg": { light: "rgba(26, 44, 64, 0.96)", dark: "rgba(26, 44, 64, 0.96)" },
			"--dsw-alias-switch-thumb": { light: "#ffffff", dark: "#ffffff" },

			// Sky hairline borders
			"--dsw-alias-border-l1": { light: "rgba(39, 66, 94, 0.10)", dark: "rgba(39, 66, 94, 0.12)" },
			"--dsw-alias-border-l2": { light: "rgba(39, 66, 94, 0.16)", dark: "rgba(39, 66, 94, 0.18)" },
			"--dsw-alias-border-l2-darkmode-thin": { light: "rgba(39, 66, 94, 0.16)", dark: "rgba(39, 66, 94, 0.18)" },
			"--dsw-alias-border-l3": { light: "rgba(39, 66, 94, 0.24)", dark: "rgba(39, 66, 94, 0.26)" },
			"--dsw-alias-border-l4": { light: "rgba(39, 66, 94, 0.34)", dark: "rgba(39, 66, 94, 0.36)" },

			// Deep navy text on white, in both modes
			"--dsw-alias-label-primary": { light: "#1c2f47", dark: "#1c2f47" },
			"--dsw-alias-label-secondary": { light: "#3d5a7d", dark: "#3d5a7d" },
			"--dsw-alias-label-tertiary": { light: "#5f83b0", dark: "#55769e" },
			"--dsw-alias-label-caption": { light: "#7ea3cc", dark: "#6d92bd" },
			"--dsw-alias-label-dimmed": { light: "#b9d4ec", dark: "#a9c6e0" },
			"--dsw-alias-label-primary-bluish": { light: "#27425e", dark: "#27425e" },
			"--dsw-alias-label-deep-diving": { light: "#a61c4d", dark: "#a61c4d" },
			"--dsw-alias-label-deep-diving-shimmer": {
				light: "color-mix(in srgb, #ec4f8a 45%, transparent)",
				dark: "color-mix(in srgb, #ec4f8a 45%, transparent)"
			},

			// Sakura pink for brand/actions, clear sky blue for links
			"--dsw-alias-brand-primary": { light: "#a61c4d", dark: "#a61c4d" },
			"--dsw-alias-brand-primary-new-colorprimary-new-color": { light: "#a61c4d", dark: "#a61c4d" },
			"--dsw-alias-link": { light: "#1d5cb8", dark: "#1d5cb8" },
			"--dsw-alias-state-business-primary": { light: "#a61c4d", dark: "#a61c4d" },
			"--dsw-alias-state-business-tertiary": { light: "#ffd9e6", dark: "#ffd9e6" },
			"--dsw-alias-button-primary-fill": { light: "#b51e56", dark: "#b51e56" },
			"--dsw-alias-button-primary-hover": { light: "#9c1749", dark: "#9c1749" },
			"--dsw-alias-button-primary-dimmed": { light: "#ffd9e6", dark: "#ffd9e6" },
			"--dsw-alias-button-info-fill": { light: "#1d5cb8", dark: "#1d5cb8" },
			"--dsw-alias-button-info-hover": { light: "#174a96", dark: "#174a96" },

			// Buttons & interaction states
			"--dsw-alias-button-elevated-fill": { light: "rgba(255, 255, 255, 0.94)", dark: "rgba(255, 255, 255, 0.94)" },
			"--dsw-alias-button-floating-fill": { light: "rgba(255, 255, 255, 0.95)", dark: "rgba(255, 255, 255, 0.95)" },
			"--dsw-alias-button-floating-hover": { light: "rgba(240, 247, 252, 0.97)", dark: "rgba(238, 246, 252, 0.97)" },
			"--dsw-alias-button-ghost-active-fill": { light: "rgba(207, 228, 244, 0.86)", dark: "rgba(199, 222, 242, 0.88)" },
			"--dsw-alias-button-ghost-active-hover": { light: "rgba(185, 212, 236, 0.92)", dark: "rgba(178, 206, 233, 0.92)" },
			"--dsw-alias-button-ghost-active-border": { light: "rgba(126, 163, 204, 0.55)", dark: "rgba(126, 163, 204, 0.55)" },
			"--dsw-alias-button-contrast-fill": { light: "#27425e", dark: "#27425e" },
			"--dsw-alias-button-tool-bar-fill": both("rgba(39, 66, 94, 0.62)"),
			"--dsw-alias-button-tool-bar-hover": both("rgba(53, 84, 118, 0.78)"),
			"--dsw-alias-button-tool-bar-fill-invisible": both("rgba(26, 44, 64, 0.42)"),
			"--dsw-alias-interactive-bg-hover": { light: "rgba(39, 66, 94, 0.06)", dark: "rgba(39, 66, 94, 0.07)" },
			"--dsw-alias-interactive-bg-active": { light: "rgba(39, 66, 94, 0.12)", dark: "rgba(39, 66, 94, 0.13)" },
			"--dsw-alias-interactive-bg-hover-accent": { light: "rgba(236, 79, 138, 0.12)", dark: "rgba(236, 79, 138, 0.13)" },
			"--dsw-alias-interactive-bg-hover-solid": { light: "rgba(234, 243, 251, 0.95)", dark: "rgba(228, 240, 250, 0.95)" },

			// Markdown & code blocks — near-opaque so code stays crisp
			"--dsw-alias-markdown-code-block": { light: "rgba(244, 249, 253, 0.97)", dark: "rgba(240, 247, 252, 0.97)" },
			"--dsw-alias-markdown-code-block-banner": { light: "rgba(234, 243, 251, 0.97)", dark: "rgba(230, 241, 249, 0.97)" },
			"--dsw-alias-markdown-inline-code": { light: "rgba(234, 243, 251, 0.96)", dark: "rgba(230, 241, 249, 0.96)" },
			"--dsw-alias-markdown-citation": { light: "rgba(223, 238, 249, 0.96)", dark: "rgba(217, 233, 247, 0.96)" },
			"--dsw-alias-markdown-tag": { light: "rgba(234, 243, 251, 0.96)", dark: "rgba(230, 241, 249, 0.96)" },
			"--dsw-alias-markdown-placeholder": { light: "rgba(244, 249, 253, 0.95)", dark: "rgba(240, 247, 252, 0.95)" },
			"--dsw-alias-markdown-code-segment-unselected": { light: "rgba(234, 243, 251, 0.95)", dark: "rgba(230, 241, 249, 0.95)" },
			"--dsw-alias-markdown-code-segment-selected": { light: "rgba(255, 255, 255, 0.97)", dark: "rgba(255, 255, 255, 0.97)" }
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

		const SAKURA_CSS = `
/* Wide blue sky behind the entire dsh app */
html, body {
	background-color: #d9ecf9 !important;
	background-image: linear-gradient(180deg, #eef7fd 0%, #d9ecf9 34%, #c3def3 58%, #a9c9e8 100%) !important;
	background-attachment: fixed !important;
}

@media (prefers-color-scheme: dark) {
	html, body {
		background-color: #c3def3 !important;
		background-image: linear-gradient(180deg, #e2f0fb 0%, #c3def3 36%, #a9c9e8 64%, #8fb3e0 100%) !important;
	}
}

/* The app always paints above the scenery and the leaves */
#root, #app, [data-dsh-root] {
	position: relative;
	z-index: 1;
}

/* Fixed scenery layer behind the app */
#dsh-sakura-scene {
	position: fixed;
	inset: 0;
	z-index: 0;
	pointer-events: none;
	overflow: hidden;
	user-select: none;
}

#dsh-sakura-scene .dsh-sakura-sun-halo {
	position: absolute;
	top: -80px;
	left: 38%;
	width: 420px;
	height: 420px;
	border-radius: 50%;
	background: radial-gradient(
		circle,
		rgba(255, 252, 235, 0.55) 0%,
		rgba(255, 244, 214, 0.26) 38%,
		rgba(255, 244, 214, 0.08) 62%,
		transparent 78%
	);
}

@keyframes dsh-sakura-cloud-drift {
	0% { transform: translateX(-3%); }
	100% { transform: translateX(3%); }
}

#dsh-sakura-scene .dsh-sakura-cloud {
	position: absolute;
	opacity: 0.92;
	animation: dsh-sakura-cloud-drift 46s ease-in-out infinite alternate;
}

#dsh-sakura-scene .dsh-sakura-cloud-a { top: 4%; left: 2%; width: 430px; height: 120px; }
#dsh-sakura-scene .dsh-sakura-cloud-b { top: 9%; right: 4%; width: 380px; height: 105px; animation-duration: 58s; }
#dsh-sakura-scene .dsh-sakura-cloud-c { top: 20%; left: 34%; width: 300px; height: 84px; opacity: 0.7; animation-duration: 66s; }

#dsh-sakura-scene .dsh-sakura-branch-left {
	position: absolute;
	top: 0;
	left: 0;
	width: 360px;
	height: 150px;
	opacity: 0.95;
}

#dsh-sakura-scene .dsh-sakura-branch-right {
	position: absolute;
	top: 0;
	right: 0;
	width: 360px;
	height: 150px;
	opacity: 0.95;
	transform: scaleX(-1);
}

/* The flower meadow rolls along the bottom of the window */
#dsh-sakura-scene .dsh-sakura-meadow {
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	width: 100%;
	height: 44vh;
	min-height: 240px;
}

/* Soft white vignette at the corners, like the reference painting */
#dsh-sakura-scene .dsh-sakura-vignette {
	position: absolute;
	inset: 0;
	background: radial-gradient(ellipse 120% 90% at 50% 42%, transparent 55%, rgba(255, 255, 255, 0.35) 88%, rgba(255, 255, 255, 0.55) 100%);
}

/* A breath of haze where the meadow meets the sky */
#dsh-sakura-scene .dsh-sakura-haze {
	position: absolute;
	left: 0;
	right: 0;
	bottom: 34vh;
	height: 90px;
	background: linear-gradient(180deg, transparent, rgba(255, 252, 240, 0.35), transparent);
}

/* Falling-leaf canvas: behind the app, zero pointer interference.
   Leaves drift through the sky and margins only — chat bubbles, the
   composer and code blocks paint above them. */
#dsh-sakura-petals {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	z-index: 0;
	pointer-events: none;
}

/* Foreground canvas holding only the leaves that have come to rest on
   the top edges of chat boxes, the composer and code blocks. It never
   intercepts clicks, and resting leaves sit on the ledge of a box —
   never over its letters. */
#dsh-sakura-resting {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	z-index: 60;
	pointer-events: none;
}

/* Soft sky sheen on scrollbars */
::-webkit-scrollbar-thumb {
	background: rgba(126, 163, 204, 0.32) !important;
	border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
	background: rgba(236, 79, 138, 0.38) !important;
}
`;

		/** Deterministic pseudo-random generator so the scenery is stable. */
		function seededRandom(seed) {
			let state = seed >>> 0;
			return () => {
				state = (state * 1664525 + 1013904223) >>> 0;
				return state / 4294967296;
			};
		}

		const BLOSSOM_FILLS = ["#ffd9e6", "#ffb3cc", "#ff8fb5", "#fff0f5", "#f78fb8"];

		/** One small five-petal sakura flower centred at (x, y). */
		function sakuraFlower(rand, x, y, s) {
			let petals = "";
			const base = rand() * Math.PI * 2;
			const fill = BLOSSOM_FILLS[Math.floor(rand() * BLOSSOM_FILLS.length)];
			for (let i = 0; i < 5; i++) {
				const a = base + (i / 5) * Math.PI * 2;
				const px = (x + Math.cos(a) * s * 0.55).toFixed(1);
				const py = (y + Math.sin(a) * s * 0.55).toFixed(1);
				const deg = ((a * 180) / Math.PI + 90).toFixed(0);
				petals += `<ellipse cx="${px}" cy="${py}" rx="${(s * 0.42).toFixed(1)}" ry="${(s * 0.62).toFixed(1)}" fill="${fill}" fill-opacity="0.92" transform="rotate(${deg} ${px} ${py})"/>`;
			}
			return petals + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(s * 0.2).toFixed(1)}" fill="#fff7e0"/>`;
		}

		/** An airy cluster of sakura flowers around (cx, cy) within radius r. */
		function blossomCluster(rand, cx, cy, r, count) {
			let out = "";
			for (let i = 0; i < count; i++) {
				const angle = rand() * Math.PI * 2;
				const dist = Math.sqrt(rand()) * r;
				const x = cx + Math.cos(angle) * dist;
				const y = cy + Math.sin(angle) * dist * 0.7;
				out += sakuraFlower(rand, x, y, 3.4 + rand() * 4.6);
			}
			// A few unopened buds for delicacy
			for (let i = 0; i < Math.ceil(count / 3); i++) {
				const x = (cx + (rand() - 0.5) * r * 1.7).toFixed(1);
				const y = (cy + (rand() - 0.5) * r * 1.1).toFixed(1);
				out += `<circle cx="${x}" cy="${y}" r="${(1.6 + rand() * 1.6).toFixed(1)}" fill="#f76fa0" fill-opacity="0.85"/>`;
			}
			return out;
		}

		/** A soft, blurred cumulus cloud with layered puffs. */
		function cloudSVG(cls) {
			return `
<svg class="dsh-sakura-cloud ${cls}" viewBox="0 0 430 120" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<filter id="dsh-sakura-cloud-soft-${cls}" x="-20%" y="-40%" width="140%" height="180%">
			<feGaussianBlur stdDeviation="5"/>
		</filter>
	</defs>
	<g fill="#ffffff" filter="url(#dsh-sakura-cloud-soft-${cls})">
		<ellipse cx="110" cy="86" rx="100" ry="26" fill-opacity="0.75"/>
		<ellipse cx="185" cy="66" rx="88" ry="34" fill-opacity="0.85"/>
		<ellipse cx="270" cy="76" rx="92" ry="28" fill-opacity="0.8"/>
		<ellipse cx="340" cy="90" rx="60" ry="18" fill-opacity="0.7"/>
		<ellipse cx="160" cy="52" rx="52" ry="22" fill-opacity="0.65"/>
		<ellipse cx="240" cy="56" rx="58" ry="20" fill-opacity="0.6"/>
	</g>
	<g fill="#ffffff">
		<ellipse cx="185" cy="72" rx="70" ry="24" fill-opacity="0.55"/>
		<ellipse cx="265" cy="82" rx="66" ry="18" fill-opacity="0.5"/>
	</g>
</svg>`;
		}

		/** A slim, tapered cherry branch reaching in from a top corner — the leaf source. */
		function branchSVG(seed, cls) {
			const rand = seededRandom(seed);
			let clusters = "";
			const spots = [
				[36, 22, 30, 10], [92, 36, 26, 9], [148, 48, 21, 8], [202, 58, 16, 6],
				[252, 66, 12, 5], [64, 56, 18, 6], [124, 70, 14, 5], [22, 50, 16, 6]
			];
			for (const [x, y, r, n] of spots) clusters += blossomCluster(rand, x, y, r, n);
			return `
<svg class="${cls}" viewBox="0 0 360 150" preserveAspectRatio="xMinYMin meet" xmlns="http://www.w3.org/2000/svg">
	<path d="M-12,2 C54,8 122,22 192,40 C238,51 286,60 342,66" stroke="#5a3547" stroke-width="4.4" fill="none" stroke-linecap="round"/>
	<path d="M44,9 C70,28 92,44 116,62" stroke="#5a3547" stroke-width="2.4" fill="none" stroke-linecap="round"/>
	<path d="M120,25 C142,43 164,57 192,70" stroke="#5a3547" stroke-width="2" fill="none" stroke-linecap="round"/>
	<path d="M196,41 C216,55 236,65 260,73" stroke="#5a3547" stroke-width="1.6" fill="none" stroke-linecap="round"/>
	${clusters}
</svg>`;
		}

		/** One white meadow poppy on a slender stem. */
		function poppy(rand, x, y, s, stemH) {
			let petals = "";
			const base = rand() * Math.PI * 2;
			for (let i = 0; i < 5; i++) {
				const a = base + (i / 5) * Math.PI * 2;
				const px = (x + Math.cos(a) * s * 0.58).toFixed(1);
				const py = (y + Math.sin(a) * s * 0.46).toFixed(1);
				const deg = ((a * 180) / Math.PI + 90).toFixed(0);
				petals += `<ellipse cx="${px}" cy="${py}" rx="${(s * 0.5).toFixed(1)}" ry="${(s * 0.66).toFixed(1)}" fill="#fffdf4" fill-opacity="0.97" transform="rotate(${deg} ${px} ${py})"/>`;
			}
			const stem = stemH > 0
				? `<path d="M${x.toFixed(1)},${(y + stemH).toFixed(1)} Q${(x + (rand() - 0.5) * 6).toFixed(1)},${(y + stemH * 0.5).toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}" stroke="#5d7d5f" stroke-width="${Math.max(0.8, s * 0.09).toFixed(1)}" fill="none" stroke-opacity="0.65"/>`
				: "";
			return stem + petals + `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(s * 0.26).toFixed(1)}" fill="#e9b949"/>`;
		}

		/**
		 * The ground, rebuilt after the reference painting: a concave
		 * horizon, a cream far field dense with tiny blossoms that melts
		 * — with no hard edge — into a blue near field covered in fine
		 * grass and hundreds of small white flowers, with stemmed poppies
		 * growing toward the viewer and the whole field fading to white
		 * at the very bottom, as in the reference.
		 */
		function meadowSVG() {
			const rand = seededRandom(20261210);
			// Far field texture: dense tiny blossoms + pale grass hints,
			// growing slightly larger toward the viewer
			let farTexture = "";
			const farFills = ["#fffdf4", "#fdf6e3", "#ffffff", "#f9efdb", "#f3e2bb"];
			for (let i = 0; i < 950; i++) {
				const x = rand() * 1440;
				const t = Math.pow(rand(), 1.3);
				const y = 52 + t * 104;
				const r = 0.7 + t * 1.7 + rand() * 0.5;
				farTexture += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${farFills[Math.floor(rand() * farFills.length)]}" fill-opacity="${(0.5 + rand() * 0.5).toFixed(2)}"/>`;
			}
			for (let i = 0; i < 260; i++) {
				const x = rand() * 1440;
				const y = 70 + rand() * 88;
				const h = 3 + rand() * 6;
				farTexture += `<path d="M${x.toFixed(1)},${y.toFixed(1)} l${((rand() - 0.5) * 3).toFixed(1)},${(-h).toFixed(1)}" stroke="#d9c49a" stroke-width="0.8" stroke-opacity="${(0.25 + rand() * 0.3).toFixed(2)}"/>`;
			}
			// Near field: fine grass in blue-greens, denser and longer lower down
			let grass = "";
			const grassFills = ["#5b84c4", "#476a94", "#7ea3cc", "#6d9a7a", "#87a86b", "#93b6e2"];
			for (let i = 0; i < 650; i++) {
				const x = rand() * 1440;
				const t = Math.pow(rand(), 0.85);
				const y = 150 + t * 202;
				const h = 5 + t * 15 + rand() * 6;
				const lean = (rand() - 0.5) * 8;
				grass += `<path d="M${x.toFixed(1)},${y.toFixed(1)} q${lean.toFixed(1)},${(-h * 0.6).toFixed(1)} ${(lean * 1.6).toFixed(1)},${(-h).toFixed(1)}" stroke="${grassFills[Math.floor(rand() * grassFills.length)]}" stroke-width="${(0.8 + rand() * 0.7).toFixed(1)}" fill="none" stroke-opacity="${(0.3 + rand() * 0.35).toFixed(2)}"/>`;
			}
			// Hundreds of small white flowers carpeting the near field
			let carpet = "";
			for (let i = 0; i < 520; i++) {
				const x = rand() * 1440;
				const t = Math.pow(rand(), 0.9);
				const y = 148 + t * 204;
				const r = 0.9 + t * 2.6 + rand() * 0.8;
				carpet += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fffdf4" fill-opacity="${(0.55 + rand() * 0.45).toFixed(2)}"/>`;
			}
			// Stemmed poppies in loose clusters, larger toward the viewer
			let poppies = "";
			for (let c = 0; c < 16; c++) {
				const cx = rand() * 1440;
				const cy = 166 + Math.pow(rand(), 1.15) * 168;
				const n = 2 + Math.floor(rand() * 4);
				for (let k = 0; k < n; k++) {
					const x = cx + (rand() - 0.5) * 90;
					const y = cy + (rand() - 0.5) * 26;
					const s = 2.4 + ((y - 150) / 205) * 9.5 + rand() * 1.6;
					poppies += poppy(rand, x, y, s, 7 + rand() * 13);
				}
			}
			// A few pink petals resting among the flowers
			let rests = "";
			for (let i = 0; i < 40; i++) {
				const x = rand() * 1440;
				const y = 160 + rand() * 184;
				const rx = 2 + rand() * 3.6;
				rests += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * 0.42).toFixed(1)}" fill="${BLOSSOM_FILLS[Math.floor(rand() * BLOSSOM_FILLS.length)]}" fill-opacity="${(0.3 + rand() * 0.35).toFixed(2)}"/>`;
			}
			return `
<svg class="dsh-sakura-meadow" viewBox="0 0 1440 360" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<linearGradient id="dsh-sakura-farfield" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#fefaf0"/>
			<stop offset="100%" stop-color="#f6ead0"/>
		</linearGradient>
		<linearGradient id="dsh-sakura-nearfield" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#93b6e2"/>
			<stop offset="55%" stop-color="#7198cd"/>
			<stop offset="100%" stop-color="#5b84c4"/>
		</linearGradient>
		<linearGradient id="dsh-sakura-blend" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#93b6e2" stop-opacity="0"/>
			<stop offset="100%" stop-color="#93b6e2" stop-opacity="1"/>
		</linearGradient>
		<linearGradient id="dsh-sakura-bottomfade" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
			<stop offset="100%" stop-color="#ffffff" stop-opacity="0.6"/>
		</linearGradient>
		<radialGradient id="dsh-sakura-lightpatch" cx="50%" cy="50%" r="50%">
			<stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"/>
			<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
		</radialGradient>
		<filter id="dsh-sakura-far-soft" x="-5%" y="-5%" width="110%" height="110%">
			<feGaussianBlur stdDeviation="0.7"/>
		</filter>
	</defs>
	<path d="M0,44 Q720,88 1440,40 L1440,360 L0,360 Z" fill="url(#dsh-sakura-farfield)"/>
	<g filter="url(#dsh-sakura-far-soft)">${farTexture}</g>
	<path d="M0,118 Q720,158 1440,112 L1440,360 L0,360 Z" fill="url(#dsh-sakura-blend)"/>
	<path d="M0,168 Q720,202 1440,162 L1440,360 L0,360 Z" fill="url(#dsh-sakura-nearfield)"/>
	${grass}
	${carpet}
	${rests}
	${poppies}
	<ellipse cx="360" cy="230" rx="330" ry="70" fill="url(#dsh-sakura-lightpatch)"/>
	<ellipse cx="1080" cy="260" rx="360" ry="80" fill="url(#dsh-sakura-lightpatch)"/>
	<rect x="0" y="288" width="1440" height="72" fill="url(#dsh-sakura-bottomfade)"/>
</svg>`;
		}

		/** Mounts the meadow scenery and the falling-leaf canvas behind the app. */
		function mountSakuraAtmosphere() {
			if (typeof document === "undefined" || typeof window === "undefined") {
				return () => {};
			}

			// 1. Stylesheet
			const style = document.createElement("style");
			style.dataset.dshSakura = "css";
			style.textContent = SAKURA_CSS;
			document.head.appendChild(style);

			// 2. Scenery layer (sun halo, clouds, corner branches, meadow, haze, vignette)
			const scene = document.createElement("div");
			scene.id = "dsh-sakura-scene";
			scene.setAttribute("aria-hidden", "true");
			scene.innerHTML =
				'<div class="dsh-sakura-sun-halo"></div>' +
				cloudSVG("dsh-sakura-cloud-a") +
				cloudSVG("dsh-sakura-cloud-b") +
				cloudSVG("dsh-sakura-cloud-c") +
				branchSVG(1123, "dsh-sakura-branch-left") +
				branchSVG(4451, "dsh-sakura-branch-right") +
				meadowSVG() +
				'<div class="dsh-sakura-haze"></div>' +
				'<div class="dsh-sakura-vignette"></div>';
			document.body.prepend(scene);

			// 3. Falling-leaf canvas, behind the app so leaves never cross text
			const canvas = document.createElement("canvas");
			canvas.id = "dsh-sakura-petals";
			canvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(canvas);

			// 4. Foreground canvas for leaves resting on box ledges
			const restingCanvas = document.createElement("canvas");
			restingCanvas.id = "dsh-sakura-resting";
			restingCanvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(restingCanvas);

			const ctx2d = canvas.getContext ? canvas.getContext("2d") : null;
			const ctxRest = restingCanvas.getContext ? restingCanvas.getContext("2d") : null;
			if (!ctx2d) {
				return () => {
					style.remove();
					scene.remove();
					canvas.remove();
					restingCanvas.remove();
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
				restingCanvas.width = Math.floor(width * dpr);
				restingCanvas.height = Math.floor(height * dpr);
				if (ctxRest) ctxRest.setTransform(dpr, 0, 0, dpr, 0, 0);
			}
			resize();

			const rand = (min, max) => min + Math.random() * (max - min);
			const LEAF_FILLS = ["#ffb3cc", "#ff8fb5", "#f76fa0", "#ffd9e6", "#ff9ebb", "#fff0f5"];

			// Leaves fall from the two corner branches, then the breeze
			// carries them across the sky and down into the meadow.
			const BRANCHES = [
				{ x0: 0.0, x1: 0.20, y0: 0.0, y1: 0.09, weight: 3 },
				{ x0: 0.80, x1: 1.0, y0: 0.0, y1: 0.09, weight: 3 },
				{ x0: 0.28, x1: 0.72, y0: -0.02, y1: 0.01, weight: 1 }
			];
			const TOTAL_WEIGHT = BRANCHES.reduce((sum, zone) => sum + zone.weight, 0);

			function pickBranch() {
				let roll = Math.random() * TOTAL_WEIGHT;
				for (const zone of BRANCHES) {
					roll -= zone.weight;
					if (roll <= 0) return zone;
				}
				return BRANCHES[0];
			}

			function makeLeaf(scattered) {
				const zone = pickBranch();
				const size = rand(5, 11);
				return {
					x: scattered ? rand(0, width) : rand(zone.x0, zone.x1) * width,
					y: scattered ? rand(0, height * 0.75) : rand(zone.y0, zone.y1) * height,
					size,
					vy: rand(11, 26) * (0.7 + size / 18),
					drift: rand(-6, 14),
					swayPhase: rand(0, Math.PI * 2),
					swaySpeed: rand(0.5, 1.1),
					swayAmp: rand(14, 32),
					rot: rand(0, Math.PI * 2),
					rotSpeed: rand(-1.0, 1.0),
					flipPhase: rand(0, Math.PI * 2),
					flipSpeed: rand(1.2, 2.6),
					alpha: rand(0.38, 0.75),
					fill: LEAF_FILLS[Math.floor(Math.random() * LEAF_FILLS.length)],
					// Each leaf comes to rest at its own depth in the meadow
					landY: height * rand(0.64, 0.97),
					resting: 0,
					onBox: null,
					restLife: 0,
					age: 0,
					life: rand(16, 30)
				};
			}

			let leaves = [];
			function seedLeaves() {
				const count = Math.round(Math.min(58, Math.max(26, width / 26)));
				leaves = [];
				for (let i = 0; i < count; i++) leaves.push(makeLeaf(true));
			}
			seedLeaves();

			/** One pink sakura petal: a soft teardrop with the classic notched tip. */
			function drawLeaf(ctx, p) {
				const s = p.size;
				const flip = Math.cos(p.flipPhase);
				ctx.save();
				ctx.translate(p.x, p.y);
				ctx.rotate(p.rot);
				ctx.scale(Math.max(0.18, Math.abs(flip)), 1);
				ctx.globalAlpha = p.alpha * (0.55 + 0.45 * Math.abs(flip));
				ctx.fillStyle = p.fill;
				ctx.beginPath();
				ctx.moveTo(0, s);
				ctx.bezierCurveTo(s * 0.78, s * 0.42, s * 0.7, -s * 0.5, s * 0.2, -s * 0.92);
				ctx.quadraticCurveTo(0, -s * 0.66, -s * 0.2, -s * 0.92);
				ctx.bezierCurveTo(-s * 0.7, -s * 0.5, -s * 0.78, s * 0.42, 0, s);
				ctx.closePath();
				ctx.fill();
				ctx.globalAlpha *= 0.5;
				ctx.fillStyle = "#ffffff";
				ctx.beginPath();
				ctx.moveTo(0, s * 0.72);
				ctx.bezierCurveTo(s * 0.3, s * 0.2, s * 0.26, -s * 0.3, s * 0.08, -s * 0.6);
				ctx.quadraticCurveTo(0, -s * 0.44, -s * 0.08, -s * 0.6);
				ctx.bezierCurveTo(-s * 0.26, -s * 0.3, -s * 0.3, s * 0.2, 0, s * 0.72);
				ctx.closePath();
				ctx.fill();
				ctx.restore();
			}

			// ---- Leaves accumulating on boxes ----
			// Chat bubbles, the composer and code blocks have ledges: their
			// top edges. Falling leaves that cross a ledge may come to rest
			// on it, gathering a few at a time, then fade and drift on.
			// Resting leaves are drawn on the foreground canvas, centred on
			// the ledge line, so they sit on the box without covering text.
			let boxes = [];
			let boxesAt = 0;

			function bgAlpha(color) {
				if (!color) return 0;
				const m = String(color).match(/rgba?\(([^)]+)\)/);
				if (!m) return 0;
				const parts = m[1].split(",").map((v) => parseFloat(v));
				return parts.length === 4 ? parts[3] : 1;
			}

			function collectBoxes() {
				boxes = [];
				if (typeof document.querySelectorAll !== "function") return;
				if (typeof window.getComputedStyle !== "function") return;
				let els;
				try {
					els = document.querySelectorAll("div, section, article, li, pre, textarea");
				} catch (e) {
					return;
				}
				const found = [];
				for (const el of els) {
					if (!el || typeof el.getBoundingClientRect !== "function") continue;
					const rect = el.getBoundingClientRect();
					if (rect.width < 140 || rect.height < 30) continue;
					if (rect.bottom < 0 || rect.top > height || rect.right < 0 || rect.left > width) continue;
					if (rect.width > width * 0.94 && rect.height > height * 0.55) continue;
					let cs;
					try { cs = window.getComputedStyle(el); } catch (e) { continue; }
					if (!cs || cs.display === "none" || cs.visibility === "hidden") continue;
					const radius = parseFloat(cs.borderRadius) || 0;
					if (radius < 9) continue;
					if (bgAlpha(cs.backgroundColor) < 0.8) continue;
					found.push({ el, rect });
				}
				// Prefer the innermost box when candidates nest
				const kept = found.filter((a) =>
					!found.some((b) => b !== a && a.el.contains && a.el.contains(b.el) &&
						(a.rect.width * a.rect.height) < (b.rect.width * b.rect.height) * 1.7)
				);
				kept.sort((a, b) => a.rect.top - b.rect.top);
				boxes = kept.slice(0, 28);
			}

			function restingCountOn(el) {
				let n = 0;
				for (const p of leaves) if (p.onBox && p.onBox.el === el) n++;
				return n;
			}

			/** Try to land leaf p on a box ledge it has just crossed. */
			function tryLandOnBox(p, prevY) {
				for (const box of boxes) {
					const r = box.rect;
					if (prevY < r.top - 1 && p.y >= r.top - 1 && p.x > r.left + 10 && p.x < r.right - 10) {
						const count = restingCountOn(box.el);
						if (count >= 7) return false;
						// Emptier ledges gather leaves more readily
						if (Math.random() > 0.62 - count * 0.07) return false;
						p.onBox = {
							el: box.el,
							relX: (p.x - r.left) / r.width,
							jitterY: rand(-1.5, 1.5)
						};
						p.resting = 0.001;
						p.restLife = rand(5, 11);
						p.rot = rand(-0.45, 0.45) + (Math.random() < 0.5 ? 0 : Math.PI);
						p.flipPhase = rand(0, Math.PI * 2);
						return true;
					}
				}
				return false;
			}

			/**
			 * Draw the leaves resting on box ledges. Readability is the
			 * hard rule: a resting leaf sits ABOVE the ledge line, its
			 * tip just touching the box's top border, body in the margin
			 * above the box — never over the box's letters.
			 */
			function drawRestingLeaves() {
				if (!ctxRest) return;
				ctxRest.clearRect(0, 0, width, height);
				for (const p of leaves) {
					if (!p.onBox) continue;
					const el = p.onBox.el;
					if (!el || el.isConnected === false || typeof el.getBoundingClientRect !== "function") continue;
					const r = el.getBoundingClientRect();
					if (r.bottom < -10 || r.top > height + 10) continue;
					p.x = r.left + p.onBox.relX * r.width;
					p.y = r.top - p.size * 0.58 + p.onBox.jitterY;
					drawLeaf(ctxRest, p);
				}
			}

			function drawFrame(dt, elapsed) {
				if (elapsed - boxesAt > 0.5 || boxesAt === 0) {
					boxesAt = elapsed;
					collectBoxes();
				}
				ctx2d.clearRect(0, 0, width, height);
				// A gentle breeze, mostly left to right like the reference sky
				const wind = 7 + Math.sin(elapsed * 0.16) * 9 + Math.cos(elapsed * 0.06) * 5;
				for (let i = 0; i < leaves.length; i++) {
					const p = leaves[i];
					if (dt > 0) {
						p.age += dt;
						if (p.resting > 0 && p.onBox) {
							// Resting on a box ledge: linger, fade, then drift on
							p.resting += dt;
							const el = p.onBox.el;
							if (!el || el.isConnected === false || p.resting > p.restLife) {
								leaves[i] = makeLeaf(false);
								continue;
							}
							if (p.resting > p.restLife - 1.4) {
								p.alpha = Math.max(0, p.alpha - dt * 0.3);
							}
						} else if (p.resting > 0) {
							// Settled among the flowers: fade away, then respawn
							p.resting += dt;
							p.alpha = Math.max(0, p.alpha - dt * 0.22);
							if (p.resting > 3.2 || p.alpha <= 0.02) {
								leaves[i] = makeLeaf(false);
								continue;
							}
						} else {
							p.swayPhase += dt * p.swaySpeed;
							p.flipPhase += dt * p.flipSpeed;
							p.rot += dt * p.rotSpeed;
							const prevY = p.y;
							p.y += p.vy * dt;
							p.x += (p.drift + wind + Math.cos(p.swayPhase) * p.swayAmp * 0.55) * dt;
							if (tryLandOnBox(p, prevY)) {
								// Landed on a ledge; drawn on the foreground canvas
							} else if (p.y >= p.landY) {
								p.y = p.landY;
								p.resting = 0.001;
								p.rot = Math.round(p.rot / (Math.PI / 2)) * (Math.PI / 2) + rand(-0.3, 0.3);
							} else if (p.x < -24 || p.x > width + 24 || p.age > p.life) {
								leaves[i] = makeLeaf(false);
								continue;
							}
						}
					}
					if (!p.onBox) drawLeaf(ctx2d, p);
				}
				drawRestingLeaves();
			}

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
				collectBoxes();
				let placed = 0;
				for (const box of boxes) {
					if (placed >= 8) break;
					const p = leaves[placed];
					if (!p) break;
					p.onBox = { el: box.el, relX: 0.2 + (placed % 3) * 0.28, jitterY: 0 };
					p.resting = 0.001;
					p.restLife = 9999;
					p.rot = 0.2;
					placed++;
				}
				drawFrame(0, 0);
			} else if (typeof window.requestAnimationFrame === "function") {
				rafId = window.requestAnimationFrame(tick);
			}

			const onResize = () => {
				resize();
				seedLeaves();
				if (reducedMotion) drawFrame(0, 0);
			};
			window.addEventListener("resize", onResize, { passive: true });
			const onScroll = () => { boxesAt = 0; };
			window.addEventListener("scroll", onScroll, { passive: true, capture: true });

			return () => {
				disposed = true;
				if (rafId && typeof window.cancelAnimationFrame === "function") {
					window.cancelAnimationFrame(rafId);
				}
				window.removeEventListener("resize", onResize);
				window.removeEventListener("scroll", onScroll, { capture: true });
				style.remove();
				scene.remove();
				canvas.remove();
				restingCanvas.remove();
			};
		}

		function apply(ctx) {
			ctx.effect(() => ctx.theme.overrideTokens(SOURCE, overrides()));
			ctx.effect(() => mountSakuraAtmosphere());
		}

		exports.apply = apply;
		exports.inject = ["theme"];
		return module.exports;
	}
});
