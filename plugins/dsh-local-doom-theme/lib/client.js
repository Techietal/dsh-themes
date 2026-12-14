// Local Doctor Doom (Avengers: Doomsday Cinematic Dark Theme) — browser half.
//
// Visual & behavioral architecture:
//   1. Dark-Lock + Latverian Obsidian / Shadowed Pine / Weathered Iron palette:
//        - Locks DOM theme attributes to Dark Mode while active (restores on unload)
//          so popovers, code blocks, and badges always match the dark aesthetic.
//   2. #dsh-doom-scene (z-index: 0, behind app root):
//        - Deep obsidian night backdrop, subtle moody vignette, and low atmospheric
//          mist tucked behind the composer.
//   3. #dsh-doom-embers (z-index: 0, behind app root):
//        - Sparse drifting cinematic embers (warm amber-ash & subtle emerald) in
//          open gutters (strictly masked out of chat text, bubbles, code blocks,
//          composer, and popovers).
//   4. #dsh-doom-actor (z-index: 9999, pointer-events: none):
//        - Cinematic ~54 px Avengers: Doomsday Victor von Doom companion:
//            * Heavy dark charcoal-pine hooded cloak with backlit rim-lighting
//            * Low-pulled hood shadowing a weathered dark hammered-iron mask
//            * Asymmetric weathered silver round chest medallion + double draped
//              silver chain looping to the shoulder seam
//            * Dark matte-iron armor, heavy dark-steel rectangular belt buckle,
//              armored gauntlets, and wide-sweeping dark physics cloak
//        - Uses New Session, the tab divider, user bubbles, block code and composer.
//        - Direct Upper-Box-to-Lowest-Level Drop:
//            * Leaps directly off an elevated box/ledge above and plunges straight
//              down through the open gutter to the floor,
//              landing in the wide-cloaked crouched Doomsday pose with dust/ash
//              plumes, fiery-amber embers, ground cracks, and micro-shake.
//        - Interactive via passive window listeners (never blocks clicks/selection):
//            * Tracks cursor gaze, click-to-cast/leap, hover sidestep, double-click
//              summon, DSH activity reactions, and Option+D on-demand box-to-ground drop.
window.__ModuleLoader__.load({
	id: "dsh-local-doom-theme",
	factory: () => {
		var module = { exports: {} };
		var exports = module.exports;

		const SOURCE = "dsh-local-doom-theme";
		const both = (value) => ({ light: value, dark: value });

		// Latverian Obsidian, Weathered Iron, Shadowed Pine & Subtle Emerald palette
		const RAMPS = {
			"neutral-bluish": {
				"00": "#ffffff",
				50: "#eef5f2",
				60: "#e2ede9",
				75: "#d2e2dc",
				100: "#bcd1c9",
				150: "#a3bcb3",
				200: "#89a59b",
				300: "#6c887e",
				400: "#526b63",
				500: "#3e544d",
				600: "#2e3f3a",
				700: "#22302d",
				750: "#1b2625",
				800: "#151e20",
				850: "#11181c",
				875: "#0e1418",
				900: "#0b1014",
				950: "#080c0f",
				1000: "#05080a"
			},
			neutral: {
				"00": "#ffffff",
				50: "#eef3f1",
				100: "#dce6e2",
				150: "#c7d6d0",
				200: "#aebfb8",
				250: "#95a8a1",
				300: "#7c9189",
				400: "#5f736c",
				500: "#475953",
				550: "#3b4b46",
				600: "#2f3d39",
				700: "#232e2c",
				800: "#182022",
				850: "#12191c",
				900: "#0d1316",
				1000: "#070a0d"
			},
			// Deep Latverian Emerald accent ramp
			deepseek: {
				50: "#e8fbf2",
				100: "#c2f3dc",
				200: "#8ce5bc",
				300: "#52d198",
				400: "#27b875",
				450: "#1fa366",
				500: "#188854",
				600: "#126d43",
				"700-delete": "#0d5534",
				800: "#0d3525",
				900: "#082217"
			}
		};

		const ALIASES = {
			// Surfaces — deep obsidian iron with crisp subtle pine-slate tint
			"--dsw-alias-bg-base": both("rgba(9, 14, 17, 0.80)"),
			"--dsw-alias-bg-layer-1": both("rgba(16, 23, 28, 0.95)"),
			"--dsw-alias-bg-layer-2": both("rgba(21, 30, 36, 0.97)"),
			"--dsw-alias-bg-layer-3": both("rgba(27, 38, 45, 0.98)"),
			"--dsw-alias-bg-document-preview": both("rgba(13, 19, 23, 0.97)"),
			"--dsw-alias-bg-module-platform": both("rgba(18, 26, 31, 0.96)"),
			"--dsw-alias-bg-multi-select": both("rgba(24, 36, 42, 0.97)"),
			"--dsw-alias-bg-overlay": both("rgba(20, 29, 35, 0.99)"),
			"--dsw-alias-bg-skeleton": both("rgba(148, 184, 168, 0.11)"),
			"--dsw-alias-bg-mask-drop": both("rgba(7, 11, 14, 0.78)"),
			"--dsw-alias-bg-document-selection": both("color-mix(in srgb, #27b875 30%, transparent)"),
			"--dsw-alias-menu-surface-fill": both("rgba(18, 26, 32, 0.98)"),
			"--dsw-alias-menu-group-header-fill": both("rgba(14, 21, 26, 0.99)"),
			"--dsw-specific-input-major": both("rgba(19, 27, 33, 0.96)"),
			"--dsw-specific-login-input": both("rgba(16, 23, 28, 0.97)"),
			"--dsw-specific-selector": both("rgba(22, 32, 38, 0.97)"),
			"--dsw-specific-tip": both("rgba(21, 31, 37, 0.97)"),
			"--dsw-specific-sidebar-fill": both("rgba(11, 16, 20, 0.93)"),
			"--dsw-specific-sidebar-nav-item-active": both("rgba(30, 56, 47, 0.82)"),
			"--dsw-specific-sidebar-nav-item-active-accent": both("rgba(39, 184, 117, 0.22)"),
			"--dsw-specific-sidebar-nav-item-hover": both("rgba(26, 39, 44, 0.85)"),
			"--dsw-specific-bubble": both("rgba(20, 29, 35, 0.96)"),
			"--dsw-specific-bubble-highlight": both("rgba(26, 40, 46, 0.98)"),
			"--dsw-alias-toast-bg": both("rgba(18, 28, 32, 0.98)"),
			"--dsw-alias-tooltip-bg": both("rgba(15, 24, 28, 0.98)"),
			"--dsw-alias-switch-thumb": both("#eef5f2"),

			// Brushed iron hairline borders
			"--dsw-alias-border-l1": both("rgba(150, 184, 170, 0.12)"),
			"--dsw-alias-border-l2": both("rgba(150, 184, 170, 0.20)"),
			"--dsw-alias-border-l2-darkmode-thin": both("rgba(150, 184, 170, 0.20)"),
			"--dsw-alias-border-l3": both("rgba(150, 184, 170, 0.30)"),
			"--dsw-alias-border-l4": both("rgba(180, 198, 206, 0.34)"),

			// High-contrast silver-bone typography
			"--dsw-alias-label-primary": both("#eaf2ef"),
			"--dsw-alias-label-secondary": both("#b8cbc4"),
			"--dsw-alias-label-tertiary": both("#8ca39a"),
			"--dsw-alias-label-caption": both("#6e857c"),
			"--dsw-alias-label-dimmed": both("#586e66"),
			"--dsw-alias-label-primary-bluish": both("#dcebe5"),
			"--dsw-alias-label-deep-diving": both("#d8a464"),
			"--dsw-alias-label-deep-diving-shimmer": both("color-mix(in srgb, #27b875 50%, transparent)"),
			"--dsw-alias-label-contrast": both("#07130e"),
			"--dsw-alias-label-white": both("#ffffff"),

			// Latverian Emerald & Weathered Silver accents
			"--dsw-alias-brand-primary": both("#27b875"),
			"--dsw-alias-brand-primary-new-colorprimary-new-color": both("#27b875"),
			"--dsw-alias-link": both("#4fd69b"),
			"--dsw-alias-state-business-primary": both("#27b875"),
			"--dsw-alias-state-business-tertiary": both("rgba(39, 184, 117, 0.16)"),
			"--dsw-alias-button-primary-fill": both("#1d945d"),
			"--dsw-alias-button-primary-hover": both("#25ad6e"),
			"--dsw-alias-button-primary-dimmed": both("rgba(29, 148, 93, 0.32)"),
			"--dsw-alias-button-info-fill": both("#1d945d"),
			"--dsw-alias-button-info-hover": both("#25ad6e"),

			// Buttons & interactive states
			"--dsw-alias-button-elevated-fill": both("rgba(24, 34, 41, 0.96)"),
			"--dsw-alias-button-floating-fill": both("rgba(24, 34, 41, 0.98)"),
			"--dsw-alias-button-floating-hover": both("rgba(31, 45, 52, 0.99)"),
			"--dsw-alias-button-ghost-active-fill": both("rgba(39, 184, 117, 0.18)"),
			"--dsw-alias-button-ghost-active-hover": both("rgba(39, 184, 117, 0.28)"),
			"--dsw-alias-button-ghost-active-border": both("rgba(39, 184, 117, 0.48)"),
			"--dsw-alias-button-contrast-fill": both("#eaf2ef"),
			"--dsw-alias-button-tool-bar-fill": both("rgba(184, 203, 196, 0.72)"),
			"--dsw-alias-button-tool-bar-hover": both("rgba(234, 242, 239, 0.94)"),
			"--dsw-alias-button-tool-bar-fill-invisible": both("rgba(184, 203, 196, 0.45)"),
			"--dsw-alias-interactive-bg-hover": both("rgba(150, 184, 170, 0.08)"),
			"--dsw-alias-interactive-bg-active": both("rgba(150, 184, 170, 0.15)"),
			"--dsw-alias-interactive-bg-hover-accent": both("rgba(39, 184, 117, 0.16)"),
			"--dsw-alias-interactive-bg-hover-solid": both("rgba(28, 41, 48, 0.97)"),

			// Markdown & code blocks — dark forged slate
			"--dsw-alias-markdown-code-block": both("rgba(12, 18, 22, 0.97)"),
			"--dsw-alias-markdown-code-block-banner": both("rgba(17, 25, 30, 0.98)"),
			"--dsw-alias-markdown-inline-code": both("rgba(25, 37, 43, 0.96)"),
			"--dsw-alias-markdown-citation": both("rgba(23, 37, 40, 0.96)"),
			"--dsw-alias-markdown-tag": both("rgba(24, 38, 42, 0.96)"),
			"--dsw-alias-markdown-placeholder": both("rgba(16, 24, 29, 0.96)"),
			"--dsw-alias-markdown-code-segment-unselected": both("rgba(16, 24, 29, 0.96)"),
			"--dsw-alias-markdown-code-segment-selected": both("rgba(26, 39, 46, 0.98)")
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

		const DOOM_CSS = `
/* Deep cinematic Doomsday obsidian-pine atmosphere behind the dsh app */
html, body {
	background-color: #090e11 !important;
	background-image: linear-gradient(180deg, #070b0e 0%, #0b1216 48%, #0e1718 82%, #0a1112 100%) !important;
	background-attachment: fixed !important;
	color: #eaf2ef;
	color-scheme: dark !important;
}

/* App UI paints above the scenery and background embers */
#root, #app, [data-dsh-root] {
	position: relative;
	z-index: 1;
}

/* Fixed Doomsday backdrop layer behind the app */
#dsh-doom-scene {
	position: fixed;
	inset: 0;
	z-index: 0;
	pointer-events: none;
	overflow: hidden;
	user-select: none;
}

/* Distant ridge, lit only while a response is in progress. */
#dsh-doom-scene::before {
 content:""; position:absolute; right:0; bottom:0;
 width:min(34vw,480px); height:min(32vh,340px);
 background:linear-gradient(165deg,#537668,#152522 65%,transparent);
 clip-path:polygon(0 100%,22% 80%,35% 74%,42% 61%,48% 60%,48% 44%,46% 44%,50% 28%,54% 44%,52% 44%,52% 53%,57% 51%,57% 32%,55% 32%,60% 10%,65% 32%,63% 32%,63% 46%,67% 46%,67% 39%,70% 28%,73% 39%,73% 52%,78% 54%,78% 44%,81% 33%,84% 44%,84% 61%,100% 72%,100% 100%);
 opacity:.15;
}
@media (prefers-reduced-motion:no-preference) {
 #dsh-doom-scene::before { transition:opacity 1s ease }
 #dsh-doom-scene[data-active]::before { opacity:.32 }
}
/* Subtle backlit atmospheric haze overhead */
#dsh-doom-scene .dsh-doom-glow {
	position: absolute;
	left: 50%;
	top: -36vmax;
	width: 72vmax;
	height: 72vmax;
	transform: translateX(-50%);
	border-radius: 50%;
	background: radial-gradient(
		circle,
		rgba(56, 94, 84, 0.14) 0%,
		rgba(24, 46, 42, 0.07) 38%,
		rgba(10, 16, 18, 0) 68%
	);
}

/* Low shadowed ash/pine mist rising behind the bottom composer */
#dsh-doom-scene .dsh-doom-mist {
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	height: 28vh;
	background: linear-gradient(
		180deg,
		rgba(10, 16, 18, 0) 0%,
		rgba(22, 34, 32, 0.22) 55%,
		rgba(18, 24, 22, 0.44) 100%
	);
}

/* Subtle dark iron vignette framing the viewport */
#dsh-doom-scene .dsh-doom-vignette {
	position: absolute;
	inset: 0;
	background: radial-gradient(
		ellipse 110% 90% at 50% 45%,
		rgba(5, 8, 10, 0) 54%,
		rgba(4, 7, 9, 0.48) 86%,
		rgba(3, 5, 7, 0.80) 100%
	);
}

/* Background embers canvas (behind app, masked out of text & boxes) */
#dsh-doom-embers {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	z-index: 0;
	pointer-events: none;
}

/* Foreground Doctor Doom character + FX canvas (strictly non-interactive) */
#dsh-doom-actor {
	position: fixed;
	inset: 0;
	width: 100vw;
	height: 100vh;
	z-index: 9999;
	pointer-events: none;
}

/* Subtle weathered-steel & ember scrollbars */
::-webkit-scrollbar-thumb {
	background: rgba(130, 156, 150, 0.28) !important;
	border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
	background: rgba(216, 152, 86, 0.52) !important;
}
`;

		/**
		 * Locks the DOM into Dark Mode while Doctor Doom theme is active so
		 * native popovers, menus, and syntax highlighting always match the dark
		 * palette. Restores original attributes/classes cleanly on unload.
		 */
		function mountDarkLock() {
			if (typeof document === "undefined") return () => {};

			const THEME_ATTRS = ["data-theme", "data-color-scheme", "data-mode"];
			const LIGHT_CLASSES = ["light", "theme-light", "light-theme"];

			const saved = new Map();
			let locking = false;

			function record(el) {
				if (!saved.has(el)) {
					saved.set(el, { attrs: new Map(), removedClasses: new Set(), addedClasses: new Set() });
				}
				return saved.get(el);
			}

			function enforceDarkOn(el) {
				if (!el || el.nodeType !== 1) return;
				for (let i = 0; i < THEME_ATTRS.length; i++) {
					const attr = THEME_ATTRS[i];
					const val = el.getAttribute(attr);
					if (val && val.toLowerCase() === "light") {
						const rec = record(el);
						if (!rec.attrs.has(attr)) rec.attrs.set(attr, val);
						el.setAttribute(attr, "dark");
					}
				}
				if (el.classList) {
					let removedLight = false;
					for (let i = 0; i < LIGHT_CLASSES.length; i++) {
						const cls = LIGHT_CLASSES[i];
						if (el.classList.contains(cls)) {
							const rec = record(el);
							rec.removedClasses.add(cls);
							el.classList.remove(cls);
							removedLight = true;
						}
					}
					if ((removedLight || el === document.documentElement) && !el.classList.contains("dark")) {
						const rec = record(el);
						rec.addedClasses.add("dark");
						el.classList.add("dark");
					}
				}
			}

			function enforceInitial() {
				if (locking) return;
				locking = true;
				try {
					enforceDarkOn(document.documentElement);
					enforceDarkOn(document.body);
					const nested = document.querySelectorAll('[data-theme="light"], [data-color-scheme="light"], [data-mode="light"], .light');
					for (let i = 0; i < nested.length; i++) enforceDarkOn(nested[i]);
				} finally {
					locking = false;
				}
			}

			enforceInitial();

			let lockObserver = null;
			if (typeof MutationObserver === "function" && document.documentElement) {
				lockObserver = new MutationObserver((mutations) => {
					if (locking) return;
					locking = true;
					try {
						for (let i = 0; i < mutations.length; i++) {
							const m = mutations[i];
							if (m.type === "attributes") {
								enforceDarkOn(m.target);
							} else if (m.type === "childList" && m.addedNodes) {
								for (let j = 0; j < m.addedNodes.length; j++) {
									const node = m.addedNodes[j];
									if (node && node.nodeType === 1) enforceDarkOn(node);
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
					attributeFilter: ["class", "data-theme", "data-color-scheme", "data-mode"]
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

		function mountDoomAtmosphere() {
			if (typeof document === "undefined" || typeof window === "undefined") {
				return () => {};
			}

			// 1. Stylesheet
			const style = document.createElement("style");
			style.dataset.dshDoom = "css";
			style.textContent = DOOM_CSS;
			document.head.appendChild(style);

			// 2. Backdrop scene
			const scene = document.createElement("div");
			scene.id = "dsh-doom-scene";
			scene.setAttribute("aria-hidden", "true");
			scene.innerHTML =
				'<div class="dsh-doom-glow"></div>' +
				'<div class="dsh-doom-mist"></div>' +
				'<div class="dsh-doom-vignette"></div>';
			document.body.prepend(scene);

			// 3. Background embers canvas
			const emberCanvas = document.createElement("canvas");
			emberCanvas.id = "dsh-doom-embers";
			emberCanvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(emberCanvas);

			// 4. Foreground Doctor Doom actor + FX canvas
			const actorCanvas = document.createElement("canvas");
			actorCanvas.id = "dsh-doom-actor";
			actorCanvas.setAttribute("aria-hidden", "true");
			document.body.appendChild(actorCanvas);

			const emberCtx = emberCanvas.getContext ? emberCanvas.getContext("2d") : null;
			const ctx = actorCanvas.getContext ? actorCanvas.getContext("2d") : null;
			if (!emberCtx || !ctx) {
				return () => {
					style.remove();
					scene.remove();
					emberCanvas.remove();
					actorCanvas.remove();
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
				emberCanvas.width = Math.floor(width * dpr);
				emberCanvas.height = Math.floor(height * dpr);
				emberCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
				actorCanvas.width = Math.floor(width * dpr);
				actorCanvas.height = Math.floor(height * dpr);
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			}
			resize();

			const rand = (min, max) => min + Math.random() * (max - min);
			const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
			const lerp = (a, b, t) => a + (b - a) * t;
			const CHAR_H = 54; // Cinematic Doomsday silhouette height

			// -----------------------------------------------------------------
			// Sparse ambient fiery-amber & ash embers in open gutters
			// -----------------------------------------------------------------
			const embers = [];
			function makeEmber(scattered) {
				const side = Math.random() < 0.5 ? "left" : "right";
				const x = side === "left" ? rand(10, width * 0.24) : width - rand(10, width * 0.24);
				return {
					x,
					y: scattered ? rand(0, height) : height + rand(6, 30),
					vx: rand(-6, 6),
					vy: -rand(10, 26),
					r: rand(0.9, 2.2),
					phase: rand(0, Math.PI * 2),
					warm: Math.random() < 0.62,
					alpha: rand(0.20, 0.52)
				};
			}
			for (let i = 0; i < 24; i++) embers.push(makeEmber(true));

			// -----------------------------------------------------------------
			// Smart Visual-Box Platform & Ledge Scanner (works with CSS modules & Tailwind)
			// -----------------------------------------------------------------
			let activeLedges = [];
			let activeOccluders = [];
			let protectedEls = [];
			let safeGutterLeft = 24;
			let safeGutterRight = width - 24;
			let composerLedge = null;
			
			

			function isTransparentBg(bg) {
				if (!bg || bg === "transparent" || bg === "none") return true;
				const m = bg.match(/rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+(?:\s*,\s*([\d.]+))?\s*\)/);
				if (!m) return false;
				return m[1] !== undefined && parseFloat(m[1]) < 0.06;
			}

			// All destinations, including manual summons, share this geometry.
			function measure(l) {
				const el = l.el;
				if (!el.isConnected || !el.getClientRects().length) return false;
				const r = el.getBoundingClientRect();
				const divider = l.kind === "divider";
				const y = divider ? r.bottom : r.top;
				if (y < CHAR_H + 3 || y > height - 8 || r.height < 10) return false;
				let left = Math.max(2, r.left), right = Math.min(width - 2, r.right);
				if (divider) {
					// Leave room for tab labels, overflow menu and title controls.
					const row = el.querySelector("[data-conversation-tabs]")?.parentElement;
					if (!row) return false;
					const tabs = row.querySelectorAll('[role="tab"],button');
					for (const item of tabs.length ? tabs : row.children) left = Math.max(left, item.getBoundingClientRect().right + 6);
					right -= 4;
				}
				if (right - left < 36) return false;
				const sample = y + (divider ? -2 : 3);
				if (![0.2, 0.5, 0.8].some(t => {
					const hit = document.elementFromPoint(left + t * (right - left), sample);
					return hit && (hit === el || el.contains(hit));
				})) return false;
				Object.assign(l, {left, right, top:y, bottom:r.bottom, width:right-left, height:r.height});
				return true;
			}

			// Observe DSH status attributes only. Ignore completed history on mount.
			let thinkingSince = 0, hoverLift = 0;
			let charging = false, settleAt = 0, pulseEnd = 0, failed = false;
			let commands = new Map(), activityTimer = 0;
			function scheduleActivity() {
				if (!focus && !document.hidden && !activityTimer) {
					activityTimer = setTimeout(readActivity, 65);
				}
			}
			function readActivity() {
				clearTimeout(activityTimer);
				activityTimer = 0;
				const now = performance.now();
				const next = new Map();
				let running = false;
				for (const card of document.querySelectorAll('[data-chat-turn] :is([data-tool],[data-variant="bash"],[data-variant="others"])[data-state]')) {
					const key = card.closest("[data-chat-node-key]")?.dataset.chatNodeKey || card;
					const state = card.dataset.state;
					next.set(key, state);
					if (state === "running") running = true;
					if (commands.get(key) === "running" && (state === "ok" || state === "error")) {
						failed = state === "error";
						// Defer the result flash until the entire response ends.
					}
				}
				commands = next;
				const working = running || document.querySelector('button[aria-label="Stop generating"],button[aria-label="停止生成"],[data-chat-turn] [data-streaming="true"]');
				if (working) {
					if (!charging) {
						thinkingSince = now;
						pulseEnd = 0;
						failed = false;
						doom.pendingBoxDrop = false;
					}
					charging = true;
					settleAt = now + 450;
				} else if (charging && now >= settleAt) {
					charging = false;
					pulseEnd = now + 650;
					nextDive = Math.max(nextDive, elapsed + 6);
					doom.pendingScrollSettle = false;
				}
				if (charging && !working) scheduleActivity();
				scene.toggleAttribute("data-active", charging);
			}

			function scanDOM() {
				if (typeof document.querySelectorAll !== "function" || typeof window.getComputedStyle !== "function") {
					return;
				}

				// 0. Collect visible floating popovers, menus, dialogs & search bars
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
					'[class*="popup" i]'
				].join(", ");

				function considerOccluder(el, fromPortal) {
					if (!el || el.nodeType !== 1 || occSeen.has(el)) return;
					const tag = el.tagName;
					if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META") return;
					if (el.id === "dsh-doom-scene" || el.id === "dsh-doom-embers" || el.id === "dsh-doom-actor" || el.id === "root" || el.id === "app") return;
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
						if (!child || child.id === "root" || child.id === "app" || child.id === "dsh-doom-scene" || child.id === "dsh-doom-embers" || child.id === "dsh-doom-actor") continue;
						if (child.hasAttribute && child.hasAttribute("data-dsh-root")) continue;
						walkPortal(child, 0);
					}
				}
				activeOccluders = occluders;

				// 1. Detect sidebar boundary & collect protected text zones
				const protFound = [];
				const protSeen = new Set();
				let sidebarRight = 0;
				let chatMinLeft = width;
				let chatMaxRight = 0;

				function addProtected(el, pad) {
					if (!el || el.nodeType !== 1 || protSeen.has(el)) return;
					const tag = el.tagName;
					if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META" || tag === "HTML" || tag === "BODY") return;
					if (el.id === "dsh-doom-scene" || el.id === "dsh-doom-embers" || el.id === "dsh-doom-actor" || el.id === "root" || el.id === "app") return;
					if (el.hasAttribute && el.hasAttribute("data-dsh-root")) return;
					const rect = el.getBoundingClientRect();
					if (rect.width < 24 || rect.height < 14) return;
					if (rect.width > width * 0.78 && rect.height > height * 0.58) return;
					if (rect.right < 0 || rect.left > width || rect.bottom < 0 || rect.top > height) return;
					const cs = window.getComputedStyle(el);
					if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.08) return;
					protSeen.add(el);
					protFound.push({ el, pad });
				}

				const asides = document.querySelectorAll('aside, nav, [class*="sidebar" i]');
				for (let i = 0; i < asides.length; i++) {
					const r = asides[i].getBoundingClientRect();
					if (r.left <= 16 && r.width >= 120 && r.width <= width * 0.36 && r.height >= height * 0.5) {
						sidebarRight = Math.max(sidebarRight, r.right);
					}
				}
				if (sidebarRight === 0) {
					const topDivs = document.querySelectorAll("#root > div > div, #app > div > div, [data-dsh-root] > div > div");
					for (let i = 0; i < topDivs.length; i++) {
						const r = topDivs[i].getBoundingClientRect();
						if (r.left <= 10 && r.width >= 160 && r.width <= width * 0.32 && r.height >= height * 0.75) {
							sidebarRight = Math.max(sidebarRight, r.right);
						}
					}
				}
				

				// Explicit DSH surfaces only. Text contributes collision bounds only.
				const deduped = [];
				const seen = new Set();
				function add(el, kind) {
					if (!el || seen.has(el) || el.closest('[data-turn-process-hidden="true"],[aria-hidden="true"],[role="dialog"]')) return;
					seen.add(el);
					const cs = getComputedStyle(el);
					if (cs.visibility !== "visible" || Number(cs.opacity) < 0.1) return;
					const l = {el, kind, visible:true, isHero:kind === "composer", isTurn:kind === "bubble" || kind === "code"};
					if (!measure(l)) return;
					if (l.isTurn && deduped.some(c => c.isHero && l.top >= c.top - 5 && l.right > c.left && l.left < c.right)) return;
					deduped.push(l);
					if (kind !== "divider") addProtected(el, 4);
					if (l.isHero || l.isTurn) {
						chatMinLeft = Math.min(chatMinLeft, l.left);
						chatMaxRight = Math.max(chatMaxRight, l.right);
					}
				}
				for (const el of document.querySelectorAll("[data-composer-card]")) add(el, "composer");
				for (const el of document.querySelectorAll('button[class*="_newSession"],button[aria-label="New session" i],button[aria-label="新建会话"]')) add(el, "session");
				for (const tabs of document.querySelectorAll("[data-conversation-tabs]")) {
					add(tabs.closest("header"), "divider");
				}
				for (const turn of document.querySelectorAll("[data-chat-turn]")) {
					const r = turn.getBoundingClientRect();
					if (r.bottom < 0 || r.top > height || !r.width) continue;
					for (const bubble of turn.querySelectorAll('[class*="_bubble"]')) {
						if ([...bubble.classList].some(c => c.endsWith("_bubble"))) add(bubble, "bubble");
					}
					for (const body of turn.querySelectorAll("[data-code-block-content]")) add(body.parentElement, "code");
					for (const pre of turn.querySelectorAll("pre")) {
						if (!pre.closest("[data-code-block-content]") && !pre.querySelector("[data-code-block-content]") &&
							(pre.querySelector("code") || !isTransparentBg(getComputedStyle(pre).backgroundColor))) add(pre, "code");
					}
				}
				for (const text of document.querySelectorAll("[data-chat-turn] :is(p,li,h1,h2,h3,h4,blockquote,table)")) addProtected(text, 4);
				protectedEls = protFound;

				// 4. Compute open side gutters for flight & box-to-ground drops
				const leftSpace = chatMinLeft < width ? chatMinLeft - sidebarRight : 72;
				safeGutterLeft = sidebarRight + clamp(leftSpace * 0.5, 28, 76);
				const rightSpace = chatMaxRight > 0 ? width - chatMaxRight : 72;
				safeGutterRight = width - clamp(rightSpace * 0.5, 32, 82);

				// Keep the same object for standing and airborne targets across scans.
				const previous = new Map(activeLedges.map(l => [l.el, l]));
				for (const l of activeLedges) l.visible = false;
				for (let i = 0; i < deduped.length; i++) {
					const prior = previous.get(deduped[i].el);
					if (prior) deduped[i] = Object.assign(prior, deduped[i]);
				}
				activeLedges = deduped;
				composerLedge = deduped.find((l) => l.isHero) || null;
				
			}

			// -----------------------------------------------------------------
			// Doctor Doom Actor State Machine, Interactivity & Cinematic Impact FX
			// -----------------------------------------------------------------
			const fxParticles = [];
			const dustPuffs = []; // Dark ash & ground impact dust clouds
			const shockwaves = [];
			const runes = [];
			const groundCracks = [];
			let impactShake = 0;
			

			function spawnSpark(x, y, vx, vy, color, size, life) {
				if (fxParticles.length > 150) fxParticles.shift();
				fxParticles.push({ x, y, vx, vy, color, size, life, maxLife: life });
			}

			function spawnDust(x, y, vx, vy, r, life) {
				if (dustPuffs.length > 48) dustPuffs.shift();
				dustPuffs.push({ x, y, vx, vy, r, maxR: r * rand(1.9, 2.8), life, maxLife: life });
			}

			function spawnRune(x, y, radius, life) {
				if (runes.length > 6) runes.shift();
				runes.push({ x, y, r: radius, rot: rand(0, Math.PI * 2), life, maxLife: life });
			}

			function spawnGroundCracks(x, y) {
				const segs = [];
				for (let i = 0; i < 8; i++) {
					const dir = i < 4 ? -1 : 1;
					const len = rand(20, 62);
					const midX = x + dir * len * 0.52 + rand(-4, 4);
					const midY = y - rand(1.5, 5.5);
					const endX = x + dir * len;
					const endY = y - rand(0.5, 2.8);
					segs.push({ midX, midY, endX, endY });
				}
				groundCracks.push({ x, y, segs, life: 2.5, maxLife: 2.5 });
				impactShake = 1.0;
			}

			function spawnLandingBurst(x, y, dramatic) {
				const count = dramatic ? 30 : 8;
				for (let i = 0; i < count; i++) {
					const ang = -Math.PI * rand(0.05, 0.95);
					const spd = dramatic ? rand(48, 155) : rand(18, 52);
					// Cinematic fiery-amber embers & heated ash matching the Doomsday shot
					const col = dramatic
						? i % 4 === 0
							? "#ffd08a"
							: i % 2 === 0
								? "#ff8430"
								: "#c96228"
						: i % 2 === 0
							? "#aebcc2"
							: "#e8a054";
					spawnSpark(
						x + rand(-10, 10),
						y - 2,
						Math.cos(ang) * spd,
						Math.sin(ang) * spd * 0.68,
						col,
						dramatic ? rand(1.6, 3.4) : rand(1.1, 2.0),
						dramatic ? rand(0.45, 0.95) : rand(0.22, 0.42)
					);
				}
				if (dramatic) {
					// Billowing dark ash/dust impact plumes rolling outward along the ground
					for (let d = 0; d < 12; d++) {
						const side = d < 6 ? -1 : 1;
						spawnDust(
							x + side * rand(4, 18),
							y - rand(2, 8),
							side * rand(28, 92),
							-rand(8, 28),
							rand(6, 13),
							rand(0.55, 1.05)
						);
					}
					shockwaves.push({ x, y: y - 1, r: 6, maxR: 68, life: 0.65, maxLife: 0.65, warm: true });
					shockwaves.push({ x, y: y - 1, r: 3, maxR: 42, life: 0.48, maxLife: 0.48, warm: true });
				}
			}

			function spawnBlinkFlash(x, y) {
				for (let i = 0; i < 16; i++) {
					const ang = rand(0, Math.PI * 2);
					const spd = rand(26, 78);
					spawnSpark(
						x,
						y - CHAR_H * 0.5,
						Math.cos(ang) * spd,
						Math.sin(ang) * spd,
						i % 3 === 0 ? "#b8c7cf" : "#38c984",
						rand(1.5, 2.8),
						rand(0.26, 0.50)
					);
				}
				shockwaves.push({ x, y: y - CHAR_H * 0.48, r: 4, maxR: 32, life: 0.34, maxLife: 0.34, warm: false });
				spawnRune(x, y - CHAR_H * 0.5, 18, 0.40);
			}

			// Offsets from the resting drape, in shoulder-relative coordinates.
			const cape = Array.from({ length: 7 }, () => ({}));
			function initCape() {
				for (const row of cape) {
					Object.assign(row, { x:0, y:0, flare:0, twist:0, vx:0, vy:0, vflare:0, vtwist:0 });
				}
			}
			initCape();

			// Cursor & interactivity state
			const pointer = { x: -999, y: -999, hoverTime: 0, active: false };

			const doom = {
				state: "IDLE", // IDLE | WALK | CROUCH | JUMP_ARC | FLY | BOX_DROP | SLAM_POSE | BLINK | CAST_SIGIL
				x: width * 0.72,
				y: height - 2,
				vx: 0,
				vy: 0,
				facing: -1, // 1 = right, -1 = left
				ledge: null,
				relX: 0.78,
				stateTime: 0,
				stateDur: 1.5,
				walkTargetRel: 0.25,
				walkSpeed: 54,
				walkStartRel: 0,
				walkSteps: 2,
				blinkTimer: 2.6,
				blinkDur: 0,
				squash: 0,
				eyeLookX: 0,
				eyeLookY: 0,
				// Arc / Fly / Drop / Blink parameters
				startX: 0,
				startY: 0,
				endX: 0,
				endY: 0,
				peakY: 0,
				targetLedge: null,
				targetRelX: 0.5,
				flyWaypoints: [],
				dropPhase: 0, // 0 = crouch on upper box edge, 1 = vault off box edge, 2 = plunge to ground
				dropOutX: 0,
				pendingBoxDrop: false,
				blinkMidDone: false,
				scaleAlpha: 1,
				lastActionAt: 0,
				pendingScrollSettle: false,
				scrollDir: 0
			};

			function attachToLedge(ledge, relX) {
				if (!ledge) return;
				doom.ledge = ledge;
				doom.localActions = doom.localLanding === ledge ? doom.localActions + 1 : 0;
				doom.localLanding = null;
				visits.set(ledge.el, ++visitNumber);
				doom.relX = onLedge(ledge, relX);
				rememberPosition(ledge, doom.relX);
				doom.x = ledge.left + doom.relX * ledge.width;
				doom.y = ledge.top;
			}

			function isPointInsideProtected(x, y, rects) {
				for (let i = 0; i < rects.length; i++) {
					const r = rects[i];
					if (x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 6 && y <= r.bottom + 6) {
						return true;
					}
				}
				return false;
			}

			function isArcClearOfText(x0, y0, x1, y1, peakY, rects) {
				for (let s = 1; s <= 7; s++) {
					const t = s / 8;
					const px = lerp(x0, x1, t);
					const baseLine = lerp(y0, y1, t);
					const lift = 4 * t * (1 - t) * Math.max(0, Math.min(y0, y1) - peakY);
					const py = baseLine - lift;
					if (isPointInsideProtected(px, py - CHAR_H * 0.45, rects)) return false;
				}
				return true;
			}

			// Footprints are fixed in ledge coordinates, so scrolling and frame
			// rate changes cannot slide the supporting boot across the surface.
			function walkingPose() {
				const span = Math.abs(doom.walkTargetRel - doom.walkStartRel) * doom.ledge.width;
				const travel = Math.abs(doom.relX - doom.walkStartRel) * doom.ledge.width;
				const count = doom.walkSteps;
				const progress = clamp(travel / Math.max(span, 0.01), 0, 1) * count;
				const index = Math.min(count - 1, Math.floor(progress));
				const t = progress - index;
				const weight = Math.sin(Math.PI * t);
				const stride = span / count;
				const strength = Math.min(1, stride / 10);
				function printAt(i) {
					if (i === -1) return -3.3;
					if (i === 0) return 3.3;
					if (i === count - 1) return span - 3.3;
					if (i === count) return span + 3.3;
					return (i + 0.5) * stride;
				}
				// Brief double support at heel strike and toe-off.
				const swing = clamp((t - 0.08) / 0.84, 0, 1);
				const ease = swing * swing * (3 - 2 * swing);
				const arc = Math.sin(Math.PI * swing) * strength;
				const moving = {
					x: lerp(printAt(index - 1), printAt(index + 1), ease) - travel,
					lift: 3.7 * arc,
					pitch: 0.3 * Math.sin(2 * Math.PI * swing) * strength
				};
				const planted = {x: printAt(index) - travel, lift: 0, pitch: 0};
				const blend = Math.min(1, progress, count - progress) * strength;
				return {
					far: index % 2 ? planted : moving,
					near: index % 2 ? moving : planted,
					rise: (weight * weight * 1.15 - 0.45) * blend,
					swing: Math.cos(Math.PI * progress) * blend,
					blend
				};
			}

			function startWalk(explicitRel) {
				if (!doom.ledge || doom.ledge.width < 110) {
					doom.state = "IDLE";
					doom.stateTime = 0;
					doom.stateDur = rand(1.1, 2.2);
					return;
				}
				if (typeof explicitRel === "number") {
					doom.walkTargetRel = onLedge(doom.ledge, explicitRel);
				} else {
					const goRight = doom.relX < 0.35 ? true : doom.relX > 0.65 ? false : Math.random() < 0.5;
					const span = rand(0.28, 0.62);
					doom.walkTargetRel = clamp(doom.relX + (goRight ? span : -span), 0.06, 0.94);
				}
				doom.facing = doom.walkTargetRel >= doom.relX ? 1 : -1;
				doom.walkStartRel = doom.relX;
				const distance = Math.abs(doom.walkTargetRel - doom.relX) * doom.ledge.width;
				// Complete a left/right pair before settling into the resting stance.
				doom.walkSteps = Math.max(2, 2 * Math.round(distance / 25));
				doom.walkSpeed = rand(36, 42);
				doom.vx = 0;
				doom.squash = 0;
				doom.state = "WALK";
				doom.stateTime = 0;
			}

			function startCastSigil(followUpAction) {
				doom.state = "CAST_SIGIL";
				doom.stateTime = 0;
				doom.stateDur = 0.72;
				doom.vx = 0;
				doom.vy = 0;
				doom._afterCast = followUpAction || null;
				const handX = doom.x + doom.facing * 14;
				const handY = doom.y - 31;
				spawnRune(handX, handY, 17, 0.85);
				for (let i = 0; i < 12; i++) {
					const ang = rand(0, Math.PI * 2);
					const spd = rand(20, 60);
					spawnSpark(handX, handY, Math.cos(ang) * spd, Math.sin(ang) * spd, i % 3 === 0 ? "#c5d4dc" : "#3fd692", rand(1.4, 2.5), rand(0.28, 0.54));
				}
			}

			function startJump(targetLedge, targetRelX, rects) {
				const tx = targetLedge.left + onLedge(targetLedge, targetRelX) * targetLedge.width;
				const ty = targetLedge.top;
				const dist = Math.hypot(tx - doom.x, ty - doom.y);
				const arcHeight = targetLedge === doom.ledge ? clamp(dist * 0.22, 17, 42) : clamp(dist * 0.24 + 30, 36, 110);
				const peakY = Math.max(CHAR_H + 5, Math.min(doom.y, ty) - arcHeight);

				if (dist > 410 || !isArcClearOfText(doom.x, doom.y, tx, ty, peakY, rects)) {
					if (Math.random() < 0.72) {
						startFlight(targetLedge, targetRelX);
					} else {
						startBlink(targetLedge, targetRelX);
					}
					return;
				}

				doom.targetLedge = targetLedge;
				doom.targetRelX = onLedge(targetLedge, targetRelX);
				doom.startX = doom.x;
				doom.startY = doom.y;
				doom.endX = tx;
				doom.endY = ty;
				doom.peakY = peakY;
				doom.facing = tx >= doom.x ? 1 : -1;
				doom.state = "CROUCH";
				doom.stateTime = 0;
				doom.stateDur = 0.13;
			}

			function startFlight(targetLedge, targetRelX, chainDropAfter) {
				const tx = targetLedge.left + onLedge(targetLedge, targetRelX) * targetLedge.width;
				const ty = targetLedge.top;
				// Prefer a clear short route. Otherwise round off the shortest gutter route.
				const from = { x: doom.x, y: doom.y }, to = { x: tx, y: ty };
				const cost = x => Math.abs(from.x - x) + Math.abs(tx - x);
				const lane = cost(safeGutterLeft) < cost(safeGutterRight) ? safeGutterLeft : safeGutterRight;
				const cruise = Math.max(CHAR_H + 3, Math.min(from.y, ty) - 42);
				const direct = isArcClearOfText(from.x, from.y, tx, ty, cruise, liveRectsCache);
				const controls = direct ?
					[from, {x:(from.x+tx)/2, y:cruise}, to] :
					[from, {x:lane, y:Math.max(CHAR_H + 4,from.y-32)}, {x:lane, y:Math.max(CHAR_H + 4,ty-36)}, to];
				const pts = [ {...from, distance:0} ];
				function append(x,y) {
					const prev = pts[pts.length-1];
					const length = Math.hypot(x-prev.x,y-prev.y);
					if (length > 0.01) pts.push({x,y,distance:prev.distance+length});
				}
				for (let i=1;i<controls.length-1;i++) {
					const a=controls[i-1], b=controls[i], c=controls[i+1];
					const trim = p => Math.min(0.45, 65 / Math.max(1,Math.hypot(p.x-b.x,p.y-b.y)));
					const u=trim(a), v=trim(c);
					for (let j=0;j<=8;j++) {
						const t=j/8, p=u*(1-t)**2, q=v*t*t;
						append(b.x+p*(a.x-b.x)+q*(c.x-b.x), b.y+p*(a.y-b.y)+q*(c.y-b.y));
					}
				}
				append(tx,ty);
				doom.targetLedge = targetLedge;
				doom.targetRelX = onLedge(targetLedge,targetRelX);
				doom.pendingBoxDrop = !!chainDropAfter;
				doom.flyWaypoints = pts;
				doom.state = "FLY";
				doom.stateTime = 0;
				doom.stateDur = 0.32 + pts[pts.length-1].distance / 475;
				doom.ledge = null;
			}

			// Screen direction is authoritative from takeoff through the pose.
			let nextDive = rand(7, 16), diveBalance = 0;
			function startBoxGroundDrop() {
				if (doom.state === "BOX_DROP" || doom.state === "SLAM_POSE") return;
				const side = doom.pendingBoxDrop ? doom.diveSide : doom.facing;
				doom.diveSide = side;
				doom.pendingBoxDrop = false;
				if (!composerLedge?.visible) return;
				// Screen-left and screen-right refer to the two gaps beside the composer.
				const lane = side < 0 ? (safeGutterLeft + composerLedge.left)/2 :
					(safeGutterRight + composerLedge.right)/2;
				const dropLaneX = side < 0 ? Math.min(composerLedge.left - 32, lane) : Math.max(composerLedge.right + 32, lane);
				if (dropLaneX < 28 || dropLaneX > width-28) return;
				// A left-facing dive must travel left, even when New Session
				// is farther left than the landing gap. Stage on a real ledge first.
				const advance = (dropLaneX - doom.x) * side;
				if (!doom.ledge?.visible || doom.ledge.isHero || doom.y > height-145 || advance < 0) {
					const launches = [];
					for (const l of activeLedges) {
						if (!l.visible || l.isHero || l.top > height-145) continue;
						for (const [a,b] of clearSpans(l)) {
							const lo = side < 0 ? Math.max(a,dropLaneX+30) : a;
							const hi = side > 0 ? Math.min(b,dropLaneX-30) : b;
							if (hi < lo) continue;
							const x = rand(lo,hi);
							launches.push({l,x});
						}
					}
					const launch = choose(launches,p=>1/(100+Math.abs(p.x-dropLaneX)));
					if (!launch) return;
					startBlink(launch.l,(launch.x-launch.l.left)/launch.l.width);
					doom.pendingBoxDrop = true;
					return;
				}
				nextDive = elapsed + rand(18, 36);
				diveBalance = clamp(diveBalance + side,-2,2);
				doom.facing = side;
				
				doom.startX = doom.x;
				doom.startY = doom.y;
				doom.dropOutX = dropLaneX;
				doom.endX = dropLaneX;
				doom.endY = height - 4;
				doom.targetLedge = null;
				doom.dropPhase = 0; // 0 = crouch on upper box edge, 1 = leap off box, 2 = plunge to ground
				doom.state = "BOX_DROP";
				doom.stateTime = 0;
				doom.stateDur = 0.24;
			}

			function startBlink(targetLedge, targetRelX) {
				doom.targetLedge = targetLedge;
				doom.targetRelX = onLedge(targetLedge, targetRelX);
				doom.startX = doom.x;
				doom.startY = doom.y;
				doom.endX = targetLedge.left + doom.targetRelX * targetLedge.width;
				doom.endY = targetLedge.top;
				doom.blinkMidDone = false;
				doom.state = "BLINK";
				doom.stateTime = 0;
				doom.stateDur = 0.28;
				doom.ledge = null;
				spawnBlinkFlash(doom.startX, doom.startY);
			}

			// Random draws favor neglected surfaces and sections without a fixed rotation.
			const visits = new WeakMap(), sections = new WeakMap();
			let visitNumber = 0, lastMove = "", lastLocal = "", floatUntil = 0;
			function choose(items, weight) {
				let total = 0, winner = null;
				for (const item of items) {
					const w = weight(item);
					total += w;
					if (w > 0 && Math.random()*total < w) winner = item;
				}
				return winner;
			}
			function onLedge(l, rel) {
				const margin = Math.min(0.5, 16/l.width);
				return clamp(rel,margin,1-margin);
			}
			function rememberPosition(l,rel) {
				const heat = sections.get(l.el) || Array(6).fill(0);
				for (let i=0;i<6;i++) heat[i] *= 0.62;
				heat[Math.min(5,Math.floor(rel*6))]++;
				sections.set(l.el,heat);
			}
			function clearSpans(l) {
				let spans = [[l.left+16,l.right-16]];
				for (const {el} of protectedEls) {
					if (!el.isConnected || el.contains(l.el)) continue;
					const r=el.getBoundingClientRect();
					if (r.bottom<=l.top-CHAR_H || r.top>=l.top-1 || r.left>=l.right || r.right<=l.left) continue;
					let boxes=[r];
					if (el.matches("p,li,h1,h2,h3,h4")) {
						const range=document.createRange();
						range.selectNodeContents(el);
						boxes=range.getClientRects();
					}
					for (const box of boxes) {
						if (box.bottom<=l.top-CHAR_H || box.top>=l.top-1) continue;
						spans=spans.flatMap(([a,b])=>[[a,Math.min(b,box.left-17)],[Math.max(a,box.right+17),b]])
							.filter(([a,b])=>b>=a);
						if (!spans.length) return [];
					}
				}
				return spans;
			}
			function landing(l) {
				const heat=sections.get(l.el) || [];
				const options=[];
				for (const [a,b] of clearSpans(l)) {
					for (let i=0;i<6;i++) {
						const lo=Math.max(a,l.left+l.width*i/6), hi=Math.min(b,l.left+l.width*(i+1)/6);
						if (hi>lo) options.push({lo,hi,i});
					}
				}
				const section=choose(options,s=>(s.hi-s.lo)/(1+5*(heat[s.i]||0)));
				return section && {ledge:l,rel:(rand(section.lo,section.hi)-l.left)/l.width};
			}
			function nextSurface(allow = () => true) {
				const choices = activeLedges.filter(l=>l.visible && l!==doom.ledge && allow(l)).map(landing).filter(Boolean);
				return choose(choices,({ledge:l})=>{
					const age=visitNumber-(visits.get(l.el) || 0);
					return visits.has(l.el) ? Math.min(8,0.55+age*0.95) : 8;
				});
			}

			function thinkingPhase(now) {
				if (!charging || reducedMotion) return "";
				const age = (now - thinkingSince) / 1000;
				return age < 5 ? "observe" : age < 15 ? "pace" : age < 30 ? "hover" : "study";
			}

			function walkTarget(l,thinking=false) {
				if (!l || l.width<110) return null;
				const span=clearSpans(l).find(([a,b])=>doom.x>=a-0.5 && doom.x<=b+0.5);
				if (!span) return null;
				const [a,b]=span;
				const ends=[a,b].filter(x=>Math.abs(x-doom.x)>32);
				const end=choose(ends,x=>Math.sqrt(Math.abs(x-doom.x)));
				if (end===null) return null;
				const room=Math.abs(end-doom.x);
				const longWalk=!thinking && Math.random()<0.34;
				const distance=longWalk ? rand(0.72,1)*room : rand(32, Math.min(room,thinking?145:300));
				return (doom.x+Math.sign(end-doom.x)*distance-l.left)/l.width;
			}
			function pace() {
				const end=walkTarget(doom.ledge,true);
				if (end!==null) {
					startWalk(end);
					doom.walkSpeed=31;
				} else {
					const target=nextSurface(l=>l.width>=150);
					if (target) startFlight(target.ledge,target.rel);
				}
			}
			function pickNextAction(rects, elapsed) {
				const l=doom.ledge;
				const target=nextSurface();
				const walk=walkTarget(l);
				const local=!target || (doom.localActions<2 && Math.random()<(doom.localActions ? 0.22 : 0.61));
				if (local) {
					const options=["hover","blink"];
					if (walk!==null) {
						options.push("walk");
						if (l.top > CHAR_H + 16 && Math.abs(walk-doom.relX)*l.width > 48) options.push("hop");
					}
					const action=choose(options,a=>(a==="walk"?5:a==="hover"?2:1)*(lastLocal===a?0.32:1));
					lastLocal=action;
					if (action==="walk") {
						doom.localActions++;
						startWalk(walk);
						return;
					}
					if (action==="hop") {
						doom.localLanding = l;
						const reach = Math.min(1, 210 / (Math.abs(walk-doom.relX)*l.width));
						startJump(l, lerp(doom.relX,walk,reach), rects);
						return;
					}
					if (action==="blink") {
						const spot=landing(l);
						if (spot && Math.abs(spot.rel-doom.relX)*l.width>55) {
							doom.localLanding = l;
							startBlink(l,spot.rel);
							return;
						}
					}
					doom.localActions++;
					doom.stateTime=0;
					doom.stateDur=rand(2.6,4.8);
					floatUntil=elapsed+doom.stateDur;
					return;
				}
				const dist=Math.hypot(target.ledge.left+target.rel*target.ledge.width-doom.x,target.ledge.top-doom.y);
				const moves=dist>410 ? ["flight","blink"] : ["flight","blink","jump"];
				const move=choose(moves,m=>(m==="blink"?0.7:1)*(lastMove===m?0.45:1));
				const {ledge,rel}=target;
				if (move==="blink") startBlink(ledge,rel);
				else if (move==="flight") startFlight(ledge,rel);
				else startJump(ledge,rel,rects);
				lastMove=doom.state==="FLY"?"flight":doom.state==="BLINK"?"blink":"jump";
				doom.lastActionAt=elapsed;
			}

			// -----------------------------------------------------------------
			// Avengers: Doomsday Cinematic Victor von Doom Renderer (~54 px)
			// Matches reference: dark charcoal-pine hooded cloak, shadowed iron
			// faceplate, asymmetric weathered silver chest medallion + double
			// draped silver chain, dark-steel rectangular belt buckle, wide
			// billowing dark cloak in crouched landing stance.
			// -----------------------------------------------------------------
			// Exact critically damped spring step. Slower rows near the hem
			// continue moving after the shoulders stop or change direction.
			function settleCloth(row, key, target, rate, dt) {
				const v = "v" + key;
				const delta = row[key] - target;
				const impulse = (row[v] + rate * delta) * dt;
				const decay = Math.exp(-rate * dt);
				row[key] = target + (delta + impulse) * decay;
				row[v] = (row[v] - rate * impulse) * decay;
			}

			function updateCape(dt, elapsed) {
				const falling = doom.state === "BOX_DROP" && doom.dropPhase >= 1;
				const air = falling || doom.state === "FLY" || doom.state === "JUMP_ARC";
				const impact = doom.state === "SLAM_POSE" ? Math.exp(-doom.stateTime * 4) : 0;
				const hover = clamp(hoverLift / 13, 0, 1);
				const speed = clamp(doom.vx / 360, -1, 1);
				const descent = air ? clamp(doom.vy / 650, 0, 1) : 0;
				const pull = air ? 16 : 32;
				for (let i = 1; i < cape.length; i++) {
					const row = cape[i], u = i / (cape.length - 1);
					const rate = 25 - 15 * u;
					const wave = Math.sin(elapsed * 2.65 - u * 3.2);
					const ripple = Math.sin(elapsed * 4.1 - u * 4.7 + 0.8);
					const wind = (1.4 + hover * 4.2 + (air ? 2.5 : 0)) * wave + 0.65 * ripple;
					const lag = -speed * pull + (wind - 6 * descent) * doom.facing;
					const lift = descent * 10 + Math.abs(speed) * 4 + hover * (3 + 1.6 * ripple);
					settleCloth(row, "x", u * u * lag, rate, dt);
					settleCloth(row, "y", -u * u * lift, rate + 2, dt);
					settleCloth(row, "flare", u * u * (hover * 4 + descent * 5 + impact * 10 + wave), rate, dt);
					settleCloth(row, "twist", u * u * (1 + hover * 2 + descent * 2) * ripple, rate, dt);
				}
			}

			function drawCape(dir, slam) {
				ctx.save();
				if (slam) {
					ctx.translate(4, -28);
					ctx.transform(1.12, 0, -0.22, 0.88, 0, 0);
					ctx.translate(0, 34);
				}
				// Every fold and both edges share a single curved fabric surface.
				const widths = [9, 13, 14.5, 15.5, 17, 19, 21.5];
				function point(i, side) {
					const r = cape[i], u = i / 6;
					const x = r.x * dir - 2.2 * u + side * (widths[i] + r.flare);
					const y = -36 + 5.5 * i + r.y + side * r.twist;
					return [x, y];
				}
				function seam(side, back = false) {
					const start = back ? 6 : 0, step = back ? -1 : 1;
					let p = point(start, side);
					for (let j = 1; j <= 6; j++) {
						const q = point(start + step * j, side);
						if (j === 6) ctx.quadraticCurveTo(...p, ...q);
						else ctx.quadraticCurveTo(...p, (p[0]+q[0])/2, (p[1]+q[1])/2);
						p = q;
					}
				}
				const [lx,ly] = point(6,-1), [rx,ry] = point(6,1);
				ctx.beginPath();
				ctx.moveTo(...point(0,-1));
				seam(-1);
				for (let i = 1; i <= 4; i++) {
					const [x,y] = point(6, -1 + i/2);
					const [cx,cy] = point(6, -1.25 + i/2);
					ctx.quadraticCurveTo(cx, cy + (i % 2 ? 2 : -1.5), x, y);
				}
				seam(1,true);
				ctx.closePath();
				ctx.fillStyle = weave(lx,ly,rx,ry,"#4a5045","#243831","#091011","#192c29","#0a1316","#29403e");
				ctx.fill();
				ctx.save();
				ctx.clip();
				for (const side of [-0.82,-0.54,0.56,0.84]) {
					ctx.beginPath();
					ctx.moveTo(...point(0,side));
					seam(side);
					ctx.lineTo(...point(6,side+0.15));
					seam(side+0.15,true);
					ctx.fillStyle = "#040d0eb0";
					ctx.fill();
				}
				ctx.restore();
				for (const side of [-1,1]) {
					ctx.beginPath();
					ctx.moveTo(...point(0,side));
					seam(side);
					ctx.lineWidth = 0.85;
					ctx.strokeStyle = side < 0 ? "#aa936eaa" : "#65838199";
					ctx.stroke();
				}
				ctx.restore();
			}

			function drawMysticRune(x, y, r, rot, alpha) {
				ctx.save();
				ctx.translate(x, y);
				ctx.rotate(rot);
				ctx.globalAlpha = alpha;
				ctx.strokeStyle = "#48d896";
				ctx.lineWidth = 1.2;
				ctx.beginPath();
				ctx.arc(0, 0, r, 0, Math.PI * 2);
				ctx.stroke();
				ctx.strokeStyle = "#b8c7cf";
				ctx.lineWidth = 0.85;
				ctx.beginPath();
				ctx.arc(0, 0, r * 0.76, 0, Math.PI * 2);
				ctx.stroke();
				ctx.strokeStyle = "rgba(72, 216, 150, 0.82)";
				ctx.lineWidth = 0.8;
				for (let t = 0; t < 2; t++) {
					ctx.beginPath();
					for (let k = 0; k < 3; k++) {
						const a = (k * Math.PI * 2) / 3 + (t * Math.PI) / 3;
						const px = Math.cos(a) * r * 0.74;
						const py = Math.sin(a) * r * 0.74;
						if (k === 0) ctx.moveTo(px, py);
						else ctx.lineTo(px, py);
					}
					ctx.closePath();
					ctx.stroke();
				}
				ctx.restore();
			}

			// Tailored to the 54px figure. Keep the patterns in local coordinates
			// so the hood, brooch and cloth move with the shoulders on impact.
			const patterns = new Map();
			function cloth(path, fill, edge, weight = 0.7) {
				if (!patterns.has(path)) patterns.set(path, new Path2D(path));
				const shape = patterns.get(path);
				if (fill) {
					ctx.fillStyle = fill;
					ctx.fill(shape);
				}
				if (edge) {
					ctx.strokeStyle = edge;
					ctx.lineWidth = weight;
					ctx.stroke(shape);
				}
			}
			function weave(x1, y1, x2, y2, ...colors) {
				const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
				colors.forEach((color,i) => gradient.addColorStop(i / (colors.length - 1), color));
				return gradient;
			}

			function drawDoom(elapsed, phase) {
				if (doom.scaleAlpha <= 0.02) return;

				ctx.save();
				ctx.globalAlpha = doom.scaleAlpha;

				const x = doom.x;
				const atRest = doom.state === "IDLE";
				const study = atRest && phase === "study";
				const y = doom.y - (atRest ? hoverLift : 0);
				const diving = doom.state === "BOX_DROP" || doom.state === "SLAM_POSE" || doom.pendingBoxDrop;
				const dir = diving ? doom.diveSide : doom.facing;
				const isWalk = doom.state === "WALK";
				const isCrouch = doom.state === "CROUCH" || (doom.state === "BOX_DROP" && doom.dropPhase === 0);
				const isSlam = doom.state === "SLAM_POSE";
				const isFly = doom.state === "FLY";
				const isDrop = doom.state === "BOX_DROP" && doom.dropPhase >= 1;
				const isJump = doom.state === "JUMP_ARC";
				const pulse = reducedMotion ? 0 : clamp((pulseEnd - performance.now()) / 650, 0, 1);
				const isCast = doom.state === "CAST_SIGIL";
				const tint = pulse && failed ? "#ffad54" : "#64ffba";

				// Subtle warm atmospheric rim-backlight behind him during the cinematic crouched landing
				if (isSlam) {
					const rimFade = clamp(1 - (doom.stateTime / doom.stateDur) * 0.65, 0.25, 1);
					const backGlow = ctx.createRadialGradient(x - dir * 12, y - 34, 3, x - dir * 8, y - 28, 42);
					backGlow.addColorStop(0, `rgba(255, 198, 132, ${0.30 * rimFade})`);
					backGlow.addColorStop(0.55, `rgba(210, 128, 64, ${0.12 * rimFade})`);
					backGlow.addColorStop(1, "rgba(10, 14, 14, 0)");
					ctx.fillStyle = backGlow;
					ctx.beginPath();
					ctx.arc(x - dir * 8, y - 28, 42, 0, Math.PI * 2);
					ctx.fill();
				}

				// Ground contact shadow
				if (!isFly && !isDrop && !isJump) {
					ctx.fillStyle = "rgba(0, 0, 0, 0.58)";
					ctx.beginPath();
					ctx.ellipse(x, doom.y - 0.5, isSlam ? 24 : 11.5 - hoverLift * 0.25, isSlam ? 3.6 : 2.8, 0, 0, Math.PI * 2);
					ctx.fill();
				}

				// 2. Body transform
				const gait = isWalk ? walkingPose() : null;
				const bob = gait ? gait.rise : Math.sin(elapsed * 2.2) * 0.35;
				const sx = 1 + doom.squash * 0.14 + (isCrouch ? 0.08 : 0) + (isSlam ? 0.12 : 0);
				const sy = 1 - doom.squash * 0.12 - (isCrouch ? 0.14 : 0) - (isSlam ? 0.18 : 0);
				const tilt = isFly ? dir * 0.16 : isDrop ? dir * 0.22 : isJump ? dir * 0.08 : 0;

				ctx.translate(x, y - bob);
				ctx.rotate(tilt);
				ctx.scale(dir * sx, sy);

				drawCape(dir, isSlam);

				// 3. Subtle dark-teal/ember flight thruster glow only during active flight
				if (isFly || (isJump && doom.vy < -40)) {
					const flameH = isFly ? 12 + Math.sin(elapsed * 42) * 3.0 : 6;
					for (let b = -1; b <= 1; b += 2) {
						const bx = b * 4.2;
						const fGrad = ctx.createLinearGradient(bx, -1, bx, flameH);
						fGrad.addColorStop(0, "#d8f5ea");
						fGrad.addColorStop(0.45, "#2db87a");
						fGrad.addColorStop(1, "rgba(25, 110, 74, 0)");
						ctx.fillStyle = fGrad;
						ctx.beginPath();
						ctx.moveTo(bx - 2.3, -1);
						ctx.lineTo(bx + 2.3, -1);
						ctx.lineTo(bx, flameH);
						ctx.closePath();
						ctx.fill();
					}
				}

				// 4. Dark Matte-Iron Armored Legs & Heavy Boots
				const drawArmoredLeg = (hipX, footX, footY, shade, foot) => {
					const bend = foot ? foot.lift : 0;
					const kneeX = isSlam ? (hipX < 0 ? -5 : 13) : (hipX + footX) * 0.5 + 1.3 + bend * 0.95;
					const kneeY = isSlam ? (hipX < 0 ? -2.2 : -13) : -9.0 - bend * 0.55;
					ctx.strokeStyle = shade;
					ctx.lineWidth = 4.5;
					ctx.lineCap = "round";
					ctx.lineJoin = "round";
					ctx.beginPath();
					ctx.moveTo(hipX, isSlam ? -10 : -16.5);
					ctx.lineTo(kneeX, kneeY);
					ctx.lineTo(footX, footY);
					ctx.stroke();
					// Subtle gunmetal knee rim
					ctx.fillStyle = "#5c6a72";
					ctx.beginPath();
					ctx.arc(kneeX + 0.4, kneeY, 1.4, 0, Math.PI * 2);
					ctx.fill();
					if (!isSlam) {
						ctx.save();
						ctx.translate(footX, footY);
						ctx.rotate(Math.atan2(kneeX - footX, footY - kneeY));
						cloth("M-2 -1 L-2.5 -7 L0 -8 L2.5 -7 L2 -1Z",weave(-2,0,2,0,"#19252a","#59686d","#253036","#121b20"));
						cloth("M-2 -6 L0 -5 L2 -6 M-2 -3 L2 -3",null,"#10191c");
						ctx.restore();
					}
					// Heavy dark armored boot
					ctx.fillStyle = shade;
					ctx.beginPath();
					ctx.save();
					ctx.translate(footX, footY);
					if (foot) ctx.rotate(foot.pitch);
					ctx.roundRect(-2.5, -2.6, 6.8, 3.6, 1.1);
					ctx.fill();
					ctx.fillStyle = "#11181b";
					ctx.fillRect(-2.2, 0.25, 6.2, 0.75);
					ctx.restore();
				};

				if (isSlam) {
					// Deep menacing forward crouch
					drawArmoredLeg(-4, -16, -3, "#415058");
					drawArmoredLeg(3, 11, -1, "#53636b");
					// Lower the hips and lean the shoulders over the planted fist.
					ctx.translate(0, 6);
					ctx.transform(1, 0, -0.21, 1, -3, 0);
				} else if (gait) {
					const hip = 3.3 - 1.9 * gait.blend;
					drawArmoredLeg(-hip, gait.far.x, bob - 1 - gait.far.lift, "#253136", gait.far);
					drawArmoredLeg(hip, gait.near.x, bob - 1 - gait.near.lift, "#435159", gait.near);
					// Lean from the hips, leaving the boots anchored.
					ctx.transform(1, 0, -0.048 * gait.blend, 1, -0.78 * gait.blend, 0);
				} else {
					drawArmoredLeg(-3.3, -3.3, -1, "#20292d");
					drawArmoredLeg(3.3, 3.3, -1, "#313d43");
				}

				// 5. Dark Shadowed-Pine Lower Tunic / Coat Skirt
				ctx.fillStyle = "#0e1917";
				ctx.beginPath();
				ctx.moveTo(-7.8, -19.5);
				ctx.lineTo(7.8, -19.5);
				ctx.lineTo(9.0, -10.5);
				ctx.lineTo(1.8, -10.5);
				ctx.lineTo(0, -13.5);
				ctx.lineTo(-1.8, -10.5);
				ctx.lineTo(-9.0, -10.5);
				ctx.closePath();
				ctx.fill();

				// 6. Broad Dark Obsidian-Pine Armored Torso
				const torsoGrad = ctx.createLinearGradient(-9, -34, 9, -18);
				torsoGrad.addColorStop(0, "#1c2b27");
				torsoGrad.addColorStop(0.55, "#111b19");
				torsoGrad.addColorStop(1, "#090f0e");
				ctx.fillStyle = torsoGrad;
				ctx.beginPath();
				ctx.moveTo(-9.4, -33.5);
				ctx.lineTo(9.4, -33.5);
				ctx.lineTo(7.4, -18.5);
				ctx.lineTo(-7.4, -18.5);
				ctx.closePath();
				ctx.fill();

				// Subtle dark gunmetal layered chest armor contour
				const chestGrad = ctx.createLinearGradient(-6, -32, 6, -21);
				chestGrad.addColorStop(0, "#354348");
				chestGrad.addColorStop(0.5, "#1e272b");
				chestGrad.addColorStop(1, "#12181b");
				ctx.fillStyle = chestGrad;
				ctx.beginPath();
				ctx.moveTo(-6.6, -32.2);
				ctx.lineTo(6.6, -32.2);
				ctx.lineTo(5.0, -21.8);
				ctx.lineTo(0, -20.5);
				ctx.lineTo(-5.0, -21.8);
				ctx.closePath();
				ctx.fill();

				// Heavy Dark-Steel Rectangular Belt & Buckle (exact Doomsday detail!)
				ctx.fillStyle = "#161d20";
				ctx.fillRect(-7.5, -20.0, 15.0, 3.0);
				// Rectangular forged-iron buckle frame
				ctx.fillStyle = "#48565d";
				ctx.beginPath();
				ctx.roundRect(-3.4, -20.8, 6.8, 4.4, 0.9);
				ctx.fill();
				ctx.fillStyle = "#12181b";
				ctx.beginPath();
				ctx.roundRect(-2.1, -19.7, 4.2, 2.2, 0.4);
				ctx.fill();
				// Subtle metallic top sheen on buckle
				ctx.fillStyle = "rgba(182, 198, 206, 0.45)";
				ctx.fillRect(-2.6, -20.6, 5.2, 0.7);

				cloth("M-7 -17 L-10 -7 L-2 -8 L0 -15 L2 -8 L10 -7 L7 -17Z",weave(-9,-15,9,-9,"#30423e","#0c1919","#24332f","#0a1214"));
				cloth("M-5 -16 L-7 -9 L-3 -10Z M4 -16 L3 -10 L6 -9Z","#101c1c");
				// 8. Armored Dark Gauntlets & Arms
				let handX, handY;
				const drawArm = (sx0, sy0, ex, ey, shade, highlight) => {
					if (sx0 > 0) {
						handX = ex;
						handY = ey;
					}
					ctx.strokeStyle = shade;
					ctx.lineWidth = 4.0;
					ctx.lineCap = "round";
					ctx.beginPath();
					ctx.moveTo(sx0, sy0);
					ctx.lineTo(ex, ey);
					ctx.stroke();
					// Overlapping vambrace plates run perpendicular to the forearm.
					ctx.save();
					ctx.translate(ex, ey);
					ctx.rotate(Math.atan2(sy0-ey, sx0-ex));
					cloth("M1 -2.1 L6 -2.6 L6 2.6 L1 2.1Z",weave(0,-2,0,2,"#859091","#39464d","#121c22"));
					cloth("M2 -2 Q3 0 2 2 M4 -2 Q5 0 4 2",null,"#10191e");
					cloth("M3 -2 L5 -2",null,"#cebc9d");
					ctx.restore();
					// Dark iron gauntlet & subtle knuckle sheen
					ctx.fillStyle = "#263035";
					ctx.beginPath();
					ctx.arc(ex, ey, 2.3, 0, Math.PI * 2);
					ctx.fill();
					ctx.fillStyle = highlight;
					ctx.beginPath();
					ctx.arc(ex + 0.5, ey - 0.5, 0.9, 0, Math.PI * 2);
					ctx.fill();
				};

				if (isSlam) {
					// Forward armored arm braced low & menacing (exact Doomsday crouch)
					drawArm(-8.4, -30, -17, -21, "#34414a", "#98abae");
					drawArm(8.4, -30, 19, -8.2, "#46565e", "#bac8ce");
				} else if (isCast || study) {
					drawArm(-8.2, -30.0, -9.8, -20.5, "#1d2629", "#6c7b84");
					drawArm(8.2, -30.0, study ? 17 : 14, study ? -24 : -31.5, "#29353a", "#8ea1ab");
				} else if (isFly || isDrop) {
					drawArm(-8.2, -30.0, -12.6, -21.0, "#1d2629", "#6c7b84");
					drawArm(8.2, -30.0, 12.6, -22.0, "#29353a", "#8ea1ab");
				} else if (atRest && (phase || Math.sin(elapsed * 0.55) > 0.74)) {
					// Bend at the elbows so the bracers cross below the mantle.
					drawArm(-8, -30, -8, -23, "#273539", "#778387");
					drawArm(8, -30, 8, -23, "#273539", "#778387");
					drawArm(-8, -23, 5, -24.5, "#3f4b50", "#98a4a6");
					drawArm(8, -22.5, -5, -25, "#46575b", "#b1b8b2");
				} else {
					const armSwing = gait ? -gait.swing * (phase ? 2.6 : 4.3) : 0;
					drawArm(-8.2, -30, -9.2 - armSwing, -19, "#1d2629", "#6c7b84");
					drawArm(8.2, -30, 9.2 + armSwing, -19, "#2a363c", "#81939e");
				}

				// The mantle falls diagonally across the breastplate into the clasp.
				// Cancel the facing mirror for the asymmetric mantle and left shoulder clasp.
				ctx.save();
				ctx.scale(dir, 1);
				const mantle = weave(-14,-34,13,-27,"#625c4e","#31433d","#142422","#0b1718","#233736");
				cloth("M-14 -26 Q-14 -34 -7 -37 L7 -38 Q15 -36 14 -26 L10 -28 Q6 -23 -6 -25 L-10 -29Z",mantle);
				cloth("M-12 -31 Q-5 -24 6 -31 Q-2 -22 -12 -31 M7 -34 L13 -33 L14 -28Z","#081313");
				cloth("M-13 -31 Q-11 -35 -6 -36 M-10 -31 Q-5 -28 0 -29",null,"#b3a78b88");
				cloth("M8 -36 Q13 -35 14 -30",null,"#56706e");

				// A round pewter shoulder pin carries two independently draped chains.
				const medX = 5.1, medY = -30;
				const metal = weave(5,-32,14,-26,"#45565c","#e1d0ac","#627578","#b6caca");
				ctx.save();
				ctx.lineCap = "round";
				const chains = "M6 -29 C9 -21 15 -25 13 -33 M6 -28 C10 -20 17 -23 13 -33";
				cloth(chains,null,"#030808",1.55);
				cloth(chains,null,metal,0.95);
				ctx.setLineDash([0.32,1.18]);
				cloth(chains,null,"#f0e3c9",0.77);
				ctx.restore();

				// Single weathered round pewter/silver medallion
				const medGrad = ctx.createRadialGradient(medX - 0.8, medY - 0.8, 0.4, medX, medY, 3.0);
				medGrad.addColorStop(0, "#dce6ec");
				medGrad.addColorStop(0.55, "#83939c");
				medGrad.addColorStop(1, "#3c474d");
				ctx.fillStyle = medGrad;
				ctx.beginPath();
				ctx.arc(medX, medY, 2.9, 0, Math.PI * 2);
				ctx.fill();
				ctx.strokeStyle = "#222a2e";
				ctx.lineWidth = 0.65;
				ctx.stroke();
				// Tiny embossed cross/crest inside medallion
				ctx.strokeStyle = "rgba(28, 36, 40, 0.72)";
				ctx.lineWidth = 0.6;
				ctx.beginPath();
				ctx.moveTo(medX, medY - 1.5);
				ctx.lineTo(medX, medY + 1.5);
				ctx.moveTo(medX - 1.3, medY);
				ctx.lineTo(medX + 1.3, medY);
				ctx.stroke();

				ctx.restore();

				// Rounded crown, deep opening and uneven folds over the pauldrons.
				const hood = weave(-10,-48,9,-39,"#88785f","#394841","#1c2e2b","#0c181a","#223532");
				cloth("M-12 -33 C-9 -39 -10 -50 -2 -52 C6 -54 9 -46 10 -40 L13 -34 Q9 -35 7 -32 Q1 -30 -6 -31Z",hood);
				cloth("M-11 -35 C-8 -41 -10 -49 -2 -52 Q1 -53 4 -51",null,"#d1b591b0",0.85);
				cloth("M-9 -35 Q-7 -44 -4 -49 Q-6 -42 -6 -37 L-4 -32Z M5 -48 Q9 -44 10 -36 L7 -39Z","#081112b8");
				cloth("M-6 -35 Q-6 -43 -2 -45 Q3 -46 7 -42 L8 -35 Q2 -30 -6 -33Z","#04090b");
				cloth("M-7 -37 Q-6 -47 2 -45 Q7 -44 8 -38",null,"#42514a",0.85);

				ctx.save();
				if (diving) ctx.translate(0.95, 0);
				// Weathered Dark Hammered-Iron Faceplate (mostly in moody hood shadow)
				const maskGrad = ctx.createLinearGradient(-4, -45, 6, -34);
				maskGrad.addColorStop(0, "#738387");
				maskGrad.addColorStop(0.45, "#3d464d");
				maskGrad.addColorStop(1, "#1c2226");
				ctx.fillStyle = maskGrad;
				ctx.beginPath();
				ctx.moveTo(-3.6, -44.6);
				ctx.lineTo(5.0, -44.6);
				ctx.lineTo(5.8, -38.0);
				ctx.lineTo(4.0, -33.6);
				ctx.lineTo(-2.4, -33.6);
				ctx.lineTo(-4.2, -38.0);
				ctx.closePath();
				ctx.fill();

				cloth("M-4 -40 L-1 -39 L-2 -35Z M5 -40 L3 -39 L4 -35Z","#667777");
				cloth("M-5 -44 Q-1 -47 6 -43 L6 -40 Q0 -42 -5 -40Z",weave(0,-44,0,-40,"#030809","#060c0ee0","#09111455"));
				cloth("M-6 -42 Q-1 -47 7 -42 Q2 -51 -6 -42","#1b2a27");
				// Subtle weathered nose-bridge highlight
				ctx.strokeStyle = "rgba(180, 194, 202, 0.36)";
				ctx.lineWidth = 0.75;
				ctx.beginPath();
				ctx.moveTo(0.8, -42.5);
				ctx.lineTo(0.8, -37.2);
				ctx.stroke();

				// Menacing dim eyes peering from under the hood shadow (subtle cold-steel/pale glint)
				if (doom.blinkDur <= 0) {
					const gx = diving ? 0.55 : clamp(doom.eyeLookX * dir, -0.6, 0.6);
					const gy = clamp(doom.eyeLookY, -0.35, 0.35);
					ctx.fillStyle = isCast ? tint : phase ? "#98c8b4" : "#95afa8";
					ctx.shadowBlur = isCast ? 4 : 0;
					ctx.shadowColor = tint;
					ctx.beginPath();
					ctx.moveTo(-1.9 + gx, -41.6 + gy);
					ctx.lineTo(0.1 + gx, -40.9 + gy);
					ctx.lineTo(-1.6 + gx, -40.4 + gy);
					ctx.closePath();
					ctx.fill();
					ctx.beginPath();
					ctx.moveTo(3.9 + gx, -41.6 + gy);
					ctx.lineTo(1.8 + gx, -40.9 + gy);
					ctx.lineTo(3.5 + gx, -40.4 + gy);
					ctx.closePath();
					ctx.fill();
				}

				// Dark hammered-iron mouth grille (subtle, menacing, weathered)
				ctx.fillStyle = "#141a1e";
				ctx.beginPath();
				ctx.roundRect(-2.0, -37.0, 5.6, 2.5, 0.5);
				ctx.fill();
				ctx.fillStyle = "#56636b";
				ctx.fillRect(-1.1, -36.8, 0.7, 2.1);
				ctx.fillRect(0.4, -36.8, 0.7, 2.1);
				ctx.fillRect(1.9, -36.8, 0.7, 2.1);

				ctx.restore();

				// A translucent rotating wireframe above the palm for long tasks.
				if (study) {
					ctx.save();
					ctx.translate(handX + 5, handY - 10 + Math.sin(elapsed * 2) * 0.8);
					ctx.lineWidth = 0.75;
					ctx.strokeStyle = "#87edc9";
					ctx.fillStyle = "#46eab326";
					ctx.globalAlpha *= clamp((performance.now() - thinkingSince - 30000) / 600, 0, 1);
					ctx.beginPath();
					ctx.moveTo(-5, 10);
					ctx.lineTo(-7, -2);
					ctx.lineTo(7, -2);
					ctx.closePath();
					ctx.fill();
					for (let i = 0; i < 4; i++) {
						const a = elapsed * 0.85 + i * Math.PI / 2;
						const px = 7 * Math.cos(a), py = 2.2 * Math.sin(a);
						ctx.beginPath();
						ctx.moveTo(0, -7);
						ctx.lineTo(px, py);
						ctx.lineTo(0, 6);
						ctx.lineTo(-7 * Math.sin(a), 2.2 * Math.cos(a));
						ctx.lineTo(px, py);
						ctx.fill();
						ctx.stroke();
					}
					ctx.restore();
				}
				if (isCast || pulse) {
					ctx.save();
					ctx.translate(isCast ? handX : medX * dir, isCast ? handY : medY);
					ctx.shadowColor = ctx.strokeStyle = ctx.fillStyle = tint;
					ctx.shadowBlur = 5;
					ctx.globalAlpha *= isCast ? 1 : pulse;
					ctx.beginPath();
					ctx.arc(0, 0, 2.5, 0, 2 * Math.PI);
					ctx.fill();
					if (pulse) {
						ctx.beginPath();
						ctx.arc(0, 0, 3 + 12 * (1 - pulse), 0, 2 * Math.PI);
						ctx.stroke();
					}
					ctx.restore();
				}
				ctx.restore();
			}

			// -----------------------------------------------------------------
			// Main animation & interactivity loop
			// -----------------------------------------------------------------
			let scanTimer = 0;
			let needsScan = true;
			let scrollingUntil = 0, manualScrollUntil = 0;
			const markScroll = () => { manualScrollUntil = performance.now() + 500; };
			let typingUntil = 0;
			let lastScrollY = window.scrollY || 0;
			let liveRectsCache = [];

			function isUserBusy(nowMs) {
				if (nowMs < typingUntil) return true;
				if (activeOccluders.length > 0) return true;
				if (typeof window.getSelection === "function") {
					const sel = window.getSelection();
					if (sel && sel.toString && sel.toString().length > 0) return true;
				}
				return false;
			}

			function drawFrame(dt, elapsed) {
				emberCtx.clearRect(0, 0, width, height);
				ctx.clearRect(0, 0, width, height);

				const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
				const phase = thinkingPhase(nowMs);
				if (phase || doom.state !== "IDLE") floatUntil = 0;
				const hovering = elapsed < floatUntil;
				const lift = (phase === "hover" || hovering) && doom.state === "IDLE" ?
					Math.min(13 + Math.sin(elapsed * 2.1) * 2, Math.max(0, doom.y - CHAR_H - 3)) * (hovering ? clamp((floatUntil-elapsed)*1.5,0,1) : 1) : 0;
				hoverLift = lerp(hoverLift, lift, Math.min(1, dt * 5));
				const isScrolling = nowMs < scrollingUntil && (!charging || nowMs < manualScrollUntil);

				scanTimer += dt;
				if (!isScrolling && ((needsScan && scanTimer >= 0.14) || scanTimer >= 0.65)) {
					needsScan = false;
					scanTimer = 0;
					scanDOM();
				}

				// Sync live ledge coordinates every frame (1:1 scroll lockstep)
				for (let l = 0; l < activeLedges.length; l++) {
					const ledge = activeLedges[l];
					ledge.visible = measure(ledge);
				}
				const available = activeLedges.find(l => l.visible);
				if (!available) return;
				if (doom.ledge && !doom.ledge.visible) {
					doom.state = "IDLE";
					doom.stateTime = 0;
					doom.pendingBoxDrop = false;
					doom.scaleAlpha = 1;
					attachToLedge(available, 0.78);
					initCape();
				}

				const liveRects = [];
				for (let i = 0; i < protectedEls.length; i++) {
					const item = protectedEls[i];
					if (!item.el || !item.el.isConnected) continue;
					const r = item.el.getBoundingClientRect();
					if (r.width < 20 || r.height < 12) continue;
					if (r.right < 0 || r.left > width || r.bottom < 0 || r.top > height) continue;
					liveRects.push({
						left: r.left - item.pad,
						top: r.top - item.pad,
						right: r.right + item.pad,
						bottom: r.bottom + item.pad,
						width: r.width + item.pad * 2,
						height: r.height + item.pad * 2
					});
				}
				liveRectsCache = liveRects;

				// 1. Background embers (masked out of protected boxes/text)
				for (let i = 0; i < embers.length; i++) {
					const e = embers[i];
					if (dt > 0) {
						e.phase += dt * 1.4;
						e.x += (e.vx + Math.sin(e.phase) * 7) * dt;
						e.y += e.vy * dt;
						if (e.y < -12) embers[i] = makeEmber(false);
					}
					emberCtx.save();
					emberCtx.globalAlpha = e.alpha * (0.65 + 0.35 * Math.sin(e.phase * 2));
					emberCtx.fillStyle = e.warm ? "#e88b42" : "#7a948c";
					emberCtx.beginPath();
					emberCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
					emberCtx.fill();
					emberCtx.restore();
				}
				if (liveRects.length > 0) {
					emberCtx.save();
					emberCtx.globalCompositeOperation = "destination-out";
					emberCtx.fillStyle = "#000000";
					for (let i = 0; i < liveRects.length; i++) {
						const r = liveRects[i];
						emberCtx.fillRect(r.left, r.top, r.width, r.height);
					}
					emberCtx.restore();
				}

				// 2. Ensure Doom starts perched cleanly on a visible ledge
				if (!doom.ledge && (doom.state === "IDLE" || doom.state === "WALK")) {
					const home = available;
					if (home) {
						attachToLedge(home, 0.82);
						initCape();
					}
				}

				// 3. Advance Doctor Doom state machine + cursor interactivity
				if (dt > 0 && !reducedMotion) {
					doom.stateTime += dt;
					doom.squash = Math.max(0, doom.squash - dt * 3.8);

					// A virtualized turn may disappear in mid-flight.
					if (["CROUCH", "JUMP_ARC", "FLY", "BLINK"].includes(doom.state) && !doom.targetLedge?.visible) {
						const dest = nextSurface();
						doom.pendingBoxDrop = false;
						doom.scaleAlpha = 1;
						startBlink(dest?.ledge || available, dest?.rel ?? 0.82);
					}

					// Eye blink timer
					if (doom.blinkDur > 0) {
						doom.blinkDur -= dt;
					} else {
						doom.blinkTimer -= dt;
						if (doom.blinkTimer <= 0) {
							doom.blinkDur = 0.13;
							doom.blinkTimer = rand(2.4, 5.4);
						}
					}

					const busy = nowMs < pulseEnd || isUserBusy(nowMs);

					// Interactive cursor gaze & hover-dodge
					if (pointer.active && !phase && !hovering && !doom.pendingBoxDrop && doom.state !== "BOX_DROP" && doom.state !== "SLAM_POSE") {
						const dxP = pointer.x - doom.x;
						const dyP = pointer.y - (doom.y - CHAR_H * 0.5);
						const distP = Math.hypot(dxP, dyP);
						if (distP < 240) {
							doom.eyeLookX = clamp(dxP / 90, -0.6, 0.6);
							doom.eyeLookY = clamp(dyP / 90, -0.35, 0.35);
							if (doom.state === "IDLE" && Math.abs(dxP) > 14) {
								doom.facing = Math.sign(dxP);
							}
						} else {
							doom.eyeLookX = lerp(doom.eyeLookX, 0, dt * 4);
							doom.eyeLookY = lerp(doom.eyeLookY, 0, dt * 4);
						}

						if (distP < 34 && doom.state === "IDLE" && !busy) {
							pointer.hoverTime += dt;
							if (pointer.hoverTime > 0.45) {
								pointer.hoverTime = 0;
								const others = activeLedges.filter((l) => l.visible && l !== doom.ledge);
								if (others.length > 0 && Math.random() < 0.7) {
									const dest = others[Math.floor(Math.random() * others.length)];
									startJump(dest, rand(0.16, 0.84), liveRects);
								} else if (doom.ledge && doom.ledge.width > 160) {
									startWalk(doom.relX < 0.5 ? rand(0.7, 0.9) : rand(0.1, 0.3));
								}
							}
						} else {
							pointer.hoverTime = Math.max(0, pointer.hoverTime - dt * 2);
						}
					}

					// Lock 1:1 to current ledge when grounded
					if (
						doom.ledge &&
						(doom.state === "IDLE" ||
							doom.state === "WALK" ||
							doom.state === "CROUCH" ||
							doom.state === "SLAM_POSE" ||
							doom.state === "CAST_SIGIL" ||
							(doom.state === "BOX_DROP" && doom.dropPhase === 0))
					) {
						doom.x = doom.ledge.left + doom.relX * doom.ledge.width;
						doom.y = doom.ledge.top;
					}

					if (doom.state === "IDLE") {
						doom.vx = 0;
						doom.vy = 0;
						if (!isScrolling && !busy && !hovering) {
							if (phase && !doom.pendingBoxDrop) {
								if (phase === "pace" && doom.stateTime >= 0.55) pace();
								if (phase === "study" && (doom.x < 42 || doom.x > width - 42)) doom.facing = doom.x < 42 ? 1 : -1;
							} else if (!doom.pendingBoxDrop && elapsed >= nextDive && doom.stateTime >= 0.6) {
								nextDive = elapsed + rand(3,7);
								// Balance by waiting for a natural turn, never by flipping at launch.
								if (diveBalance * doom.facing <= 0 || (Math.abs(diveBalance)<2 && Math.random()<0.28)) {
									startBoxGroundDrop();
								} else {
									pickNextAction(liveRects, elapsed);
								}
							} else if (doom.pendingBoxDrop && doom.stateTime >= 0.36) {
								startBoxGroundDrop();
							} else if (doom.pendingScrollSettle) {
								doom.pendingScrollSettle = false;
								pickNextAction(liveRects, elapsed);
							} else if (doom.stateTime >= doom.stateDur) {
								pickNextAction(liveRects, elapsed);
							}
						}
					} else if (doom.state === "CAST_SIGIL") {
						doom.vx = 0;
						doom.vy = 0;
						if (doom.stateTime >= doom.stateDur) {
							const cb = doom._afterCast;
							doom._afterCast = null;
							if (typeof cb === "function") {
								cb();
							} else {
								doom.state = "IDLE";
								doom.stateTime = 0;
								doom.stateDur = rand(1.0, 2.2);
							}
						}
					} else if (doom.state === "WALK") {
						if (busy || isScrolling || !doom.ledge || (phase && phase !== "pace")) {
							doom.state = "IDLE";
							doom.stateTime = 0;
							doom.stateDur = rand(1.1, 2.2);
						} else {
							const targetX = doom.ledge.left + doom.walkTargetRel * doom.ledge.width;
							const dx = targetX - doom.x;
							if (Math.abs(dx) <= 0.08) {
								doom.x = targetX;
								doom.relX = doom.walkTargetRel;
								rememberPosition(doom.ledge, doom.relX);
								doom.vx = 0;
								doom.state = "IDLE";
								doom.stateTime = 0;
								doom.stateDur = rand(1.0, 2.4);
							} else {
								const acceleration = 145;
								const speed = Math.min(doom.walkSpeed, Math.abs(doom.vx) + acceleration * dt,
									Math.sqrt(2 * acceleration * Math.abs(dx)));
								const step = Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
								doom.x += step;
								doom.vx = step / dt;
								doom.facing = Math.sign(dx);
								doom.relX = onLedge(doom.ledge, (doom.x - doom.ledge.left) / doom.ledge.width);
							}
						}
					} else if (doom.state === "CROUCH") {
						doom.vx = 0;
						if (doom.stateTime >= doom.stateDur) {
							doom.state = "JUMP_ARC";
							doom.stateTime = 0;
							const dist = Math.hypot(doom.endX - doom.startX, doom.endY - doom.startY);
							doom.stateDur = 0.32 + dist / 480;
							doom.ledge = null;
						}
					} else if (doom.state === "JUMP_ARC") {
						if (doom.targetLedge && doom.targetLedge.visible) {
							doom.endX = doom.targetLedge.left + doom.targetRelX * doom.targetLedge.width;
							doom.endY = doom.targetLedge.top;
						}
						const t = clamp(doom.stateTime / doom.stateDur, 0, 1);
						const prevX = doom.x;
						const prevY = doom.y;
						doom.x = lerp(doom.startX, doom.endX, t);
						const baseLine = lerp(doom.startY, doom.endY, t);
						const lift = 4 * t * (1 - t) * Math.max(0, Math.min(doom.startY, doom.endY) - doom.peakY);
						doom.y = baseLine - lift;
						doom.vx = (doom.x - prevX) / dt;
						doom.vy = (doom.y - prevY) / dt;
						if (t >= 1) {
							attachToLedge(doom.targetLedge || composerLedge, doom.targetRelX);
							doom.squash = 1.0;
							spawnLandingBurst(doom.x, doom.y, false);
							doom.state = "IDLE";
							doom.stateTime = 0;
							doom.stateDur = rand(1.2, 2.6);
						}
					} else if (doom.state === "FLY") {
						const pts = doom.flyWaypoints;
						const end = pts[pts.length-1];
						const globalT = clamp(doom.stateTime / doom.stateDur,0,1);
						// One acceleration and braking envelope across the entire path.
						const ramp = Math.min(0.32, 0.32 / doom.stateDur);
						const edge = Math.min(globalT, 1-globalT);
						const eased = (edge < ramp ? edge*edge/(2*ramp) : edge-ramp/2)/(1-ramp);
						const fraction = globalT < 0.5 ? eased : 1-eased;
						const distance = fraction * end.distance;
						let i=0;
						while (i+1 < pts.length && pts[i+1].distance < distance) i++;
						const a=pts[i], b=pts[i+1] || a;
						const t=(distance-a.distance)/Math.max(0.01,b.distance-a.distance);
						const prevX=doom.x, prevY=doom.y;
						const target=doom.targetLedge;
						doom.x=lerp(a.x,b.x,t)+fraction*(target.left+target.width*doom.targetRelX-end.x);
						doom.y=lerp(a.y,b.y,t)+fraction*(target.top-end.y);
						doom.vx = (doom.x - prevX) / dt;
						doom.vy = (doom.y - prevY) / dt;
						if (Math.abs(doom.vx) > 6 && !doom.pendingBoxDrop) doom.facing = Math.sign(doom.vx);

						if (Math.random() < 0.65) {
							spawnSpark(
								doom.x + rand(-5, 5),
								doom.y + 3,
								-doom.vx * 0.12 + rand(-12, 12),
								rand(20, 50),
								Math.random() < 0.3 ? "#c8dcd6" : "#34c985",
								rand(1.3, 2.4),
								rand(0.18, 0.34)
							);
						}

						if (globalT >= 1) {
							attachToLedge(doom.targetLedge || composerLedge, doom.targetRelX);
							doom.squash = 0.75;
							spawnLandingBurst(doom.x, doom.y, false);
							doom.state = "IDLE";
							doom.stateTime = 0;
							doom.stateDur = doom.pendingBoxDrop ? 0.36 : rand(1.2, 2.6);
						}
					} else if (doom.state === "BOX_DROP") {
						if (doom.dropPhase === 0) {
							// Phase 0: Anticipatory crouch right on the upper box's edge
							doom.vx = 0;
							doom.vy = 0;
							if (doom.stateTime >= doom.stateDur) {
								doom.dropPhase = 1;
								doom.startX = doom.x;
								doom.startY = doom.y;
								doom.ledge = null;
								doom.stateTime = 0;
								doom.stateDur = 0.24 + Math.abs(doom.dropOutX-doom.x)/380;
							}
						} else if (doom.dropPhase === 1) {
							// Phase 1: Athletic vault cleanly off the upper box edge into the open drop lane
							const t = clamp(doom.stateTime / doom.stateDur, 0, 1);
							const prevX = doom.x;
							const prevY = doom.y;
							doom.x = lerp(doom.startX, doom.dropOutX, t*t*(3-2*t));
							doom.y = doom.startY - Math.sin(t * Math.PI) * clamp(doom.startY - CHAR_H - 4, 0, 32);
							doom.vx = (doom.x - prevX) / dt;
							doom.vy = (doom.y - prevY) / dt;
							if (t >= 1) {
								doom.dropPhase = 2;
								doom.startX = doom.x;
								doom.startY = doom.y;
								doom.stateTime = 0;
								doom.stateDur = clamp(0.34 + (doom.endY - doom.startY) / 1450, 0.36, 0.58);
							}
						} else {
							// Phase 2: Heavy accelerating plunge straight down to the floor!
							const t = clamp(doom.stateTime / doom.stateDur, 0, 1);
							const accel = t * t;
							const prevX = doom.x;
							const prevY = doom.y;
							doom.x = lerp(doom.startX, doom.endX, t);
							doom.y = lerp(doom.startY, doom.endY, accel);
							doom.vx = (doom.x - prevX) / dt;
							doom.vy = (doom.y - prevY) / dt;
							if (Math.random() < 0.72) {
								spawnSpark(
									doom.x + rand(-8, 8),
									doom.y - 28,
									rand(-14, 14),
									-rand(28, 72),
									Math.random() < 0.45 ? "#ff9240" : "#9aa8ae",
									rand(1.2, 2.2),
									0.24
								);
							}
							if (t >= 1) {
								doom.ledge = null;
								doom.y = height - 4;
								doom.squash = 1.0;
								spawnLandingBurst(doom.x, doom.y, true);
								spawnGroundCracks(doom.x, doom.y);
								doom.state = "SLAM_POSE";
								doom.stateTime = 0;
								doom.stateDur = 2.2;
							}
						}
					} else if (doom.state === "SLAM_POSE") {
						doom.vx = doom.vy = 0;
						doom.y = height - 4;
						doom.x = clamp(doom.x, 28, width - 28);
						if (doom.stateTime >= doom.stateDur) {
							const destination = nextSurface();
							startFlight(destination?.ledge || available, destination?.rel ?? 0.82);
						}
					} else if (doom.state === "BLINK") {
						const t = clamp(doom.stateTime / doom.stateDur, 0, 1);
						if (t < 0.5) {
							doom.scaleAlpha = 1 - t * 2;
						} else {
							if (!doom.blinkMidDone) {
								doom.blinkMidDone = true;
								if (doom.pendingBoxDrop) doom.facing=doom.diveSide;
								attachToLedge(doom.targetLedge || composerLedge, doom.targetRelX);
								initCape();
								spawnBlinkFlash(doom.x, doom.y);
							}
							doom.scaleAlpha = (t - 0.5) * 2;
						}
						if (t >= 1) {
							doom.scaleAlpha = 1;
							doom.state = "IDLE";
							doom.stateTime = 0;
							doom.stateDur = rand(1.2, 2.5);
						}
					}

					updateCape(dt, elapsed);
				} else if (reducedMotion && doom.ledge) {
					doom.x = doom.ledge.left + doom.relX * doom.ledge.width;
					doom.y = doom.ledge.top;
					initCape();
				}

				// Apply subtle impact micro-shake on ground landing
				if (dt > 0 && impactShake > 0) {
					impactShake = Math.max(0, impactShake - dt * 4.5);
				}
				ctx.save();
				if (impactShake > 0.02) {
					ctx.translate(rand(-3.5, 3.5) * impactShake, rand(-2.5, 2.5) * impactShake);
				}

				// 4a. Draw cracked ground fissures from heavy landing
				for (let i = groundCracks.length - 1; i >= 0; i--) {
					const gc = groundCracks[i];
					if (dt > 0) gc.life -= dt;
					if (gc.life <= 0) {
						groundCracks.splice(i, 1);
						continue;
					}
					const a = clamp(gc.life / gc.maxLife, 0, 1);
					ctx.save();
					ctx.globalAlpha = a * 0.88;
					ctx.lineCap = "round";
					for (let s = 0; s < gc.segs.length; s++) {
						const seg = gc.segs[s];
						ctx.strokeStyle = s % 2 === 0 ? "#e88b42" : "#7e9096";
						ctx.lineWidth = 1.9 * a + 0.5;
						ctx.beginPath();
						ctx.moveTo(gc.x, gc.y - 1);
						ctx.lineTo(seg.midX, seg.midY);
						ctx.lineTo(seg.endX, seg.endY);
						ctx.stroke();
					}
					ctx.restore();
				}

				// 4b. Draw billowing dark ash/dust impact plumes
				for (let i = dustPuffs.length - 1; i >= 0; i--) {
					const dp = dustPuffs[i];
					if (dt > 0) {
						dp.life -= dt;
						dp.x += dp.vx * dt;
						dp.y += dp.vy * dt;
						dp.vx *= 0.94;
						dp.vy *= 0.95;
					}
					if (dp.life <= 0) {
						dustPuffs.splice(i, 1);
						continue;
					}
					const p = 1 - dp.life / dp.maxLife;
					const curR = lerp(dp.r, dp.maxR, p);
					ctx.save();
					ctx.globalAlpha = (1 - p) * 0.42;
					const dg = ctx.createRadialGradient(dp.x, dp.y, 1, dp.x, dp.y, curR);
					dg.addColorStop(0, "rgba(130, 140, 138, 0.72)");
					dg.addColorStop(0.6, "rgba(58, 66, 66, 0.42)");
					dg.addColorStop(1, "rgba(20, 24, 24, 0)");
					ctx.fillStyle = dg;
					ctx.beginPath();
					ctx.arc(dp.x, dp.y, curR, 0, Math.PI * 2);
					ctx.fill();
					ctx.restore();
				}

				// 4c. Advance & draw spinning mystic runes, shockwaves & embers/sparks
				for (let i = runes.length - 1; i >= 0; i--) {
					const rn = runes[i];
					if (dt > 0) {
						rn.life -= dt;
						rn.rot += dt * 2.8;
					}
					if (rn.life <= 0) {
						runes.splice(i, 1);
						continue;
					}
					const p = rn.life / rn.maxLife;
					drawMysticRune(rn.x, rn.y, rn.r * (0.8 + 0.25 * (1 - p)), rn.rot, clamp(p * 1.1, 0, 0.85));
				}

				for (let i = shockwaves.length - 1; i >= 0; i--) {
					const sw = shockwaves[i];
					if (dt > 0) sw.life -= dt;
					if (sw.life <= 0) {
						shockwaves.splice(i, 1);
						continue;
					}
					const p = 1 - sw.life / sw.maxLife;
					const curR = lerp(sw.r, sw.maxR, p);
					ctx.save();
					ctx.globalAlpha = (1 - p) * 0.76;
					ctx.strokeStyle = sw.warm ? (p < 0.4 ? "#ff9b48" : "#96a6ac") : "#38c984";
					ctx.lineWidth = 2.2 * (1 - p) + 0.6;
					ctx.beginPath();
					ctx.ellipse(sw.x, sw.y, curR, curR * 0.26, 0, 0, Math.PI * 2);
					ctx.stroke();
					ctx.restore();
				}

				for (let i = fxParticles.length - 1; i >= 0; i--) {
					const sp = fxParticles[i];
					if (dt > 0) {
						sp.life -= dt;
						sp.x += sp.vx * dt;
						sp.y += sp.vy * dt;
						sp.vy += 85 * dt;
					}
					if (sp.life <= 0) {
						fxParticles.splice(i, 1);
						continue;
					}
					ctx.save();
					ctx.globalAlpha = clamp(sp.life / sp.maxLife, 0, 1);
					ctx.fillStyle = sp.color;
					ctx.beginPath();
					ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
					ctx.fill();
					ctx.restore();
				}

				// 4d. Subtle vertical air-streak lines during freefall plunge
				if (doom.state === "BOX_DROP" && doom.dropPhase === 2) {
					ctx.save();
					ctx.strokeStyle = "rgba(182, 198, 204, 0.34)";
					ctx.lineWidth = 1.3;
					for (let w = -1; w <= 1; w++) {
						ctx.beginPath();
						ctx.moveTo(doom.x + w * 13, doom.y - 58);
						ctx.lineTo(doom.x + w * 13, doom.y - 102);
						ctx.stroke();
					}
					ctx.restore();
				}

				// 5. Draw Doctor Doom
				drawDoom(elapsed, hovering ? "hover" : phase);
				ctx.restore();

				// 6. Never paint over open popovers, menus, dialogs, or search bars
				if (activeOccluders.length > 0) {
					ctx.save();
					ctx.globalCompositeOperation = "destination-out";
					ctx.fillStyle = "#000000";
					for (let o = 0; o < activeOccluders.length; o++) {
						const el = activeOccluders[o];
						if (!el || !el.isConnected) continue;
						const r = el.getBoundingClientRect();
						if (r.width < 80 || r.height < 40) continue;
						ctx.fillRect(r.left - 3, r.top - 3, r.width + 6, r.height + 6);
					}
					ctx.restore();
				}
			}

			scanDOM();
			if (activeLedges.length) {
				const first=nextSurface();
				attachToLedge(first?.ledge || activeLedges[0],first?.rel ?? 0.5);
				initCape();
			}

			let rafId = 0;
			let lastTs = 0;
			let elapsed = 0;
			let disposed = false;

			const focusKey = SOURCE + ".focus";
			let focus = false;
			try { focus = localStorage.getItem(focusKey) === "1"; } catch {}

			function tick(ts) {
				if (disposed || document.hidden || focus) return;
				const idle = elapsed >= floatUntil && doom.state === "IDLE" && !charging && ts >= pulseEnd && !needsScan;
				if (!lastTs || ts - lastTs >= (idle ? 48 : 15)) {
					const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.06) : 0.016;
					lastTs = ts;
					elapsed += dt;
					drawFrame(dt, elapsed);
				}
				rafId = window.requestAnimationFrame(tick);
			}

			function syncMotion() {
				if (rafId) window.cancelAnimationFrame(rafId);
				lastTs = 0;
				actorCanvas.style.display = emberCanvas.style.display = focus ? "none" : "";
				if (focus || document.hidden) {
					scene.removeAttribute("data-active");
					clearTimeout(activityTimer);
					activityTimer = 0;
					commands.clear();
					charging = false;
					hoverLift = 0;
					pulseEnd = 0;
					return;
				}
				readActivity();
				scanDOM();
				if (reducedMotion) drawFrame(0, elapsed);
				else rafId = window.requestAnimationFrame(tick);
			}
			document.addEventListener("visibilitychange", syncMotion);
			syncMotion();

			// -----------------------------------------------------------------
			// Passive Event Listeners for Rich Interactivity (Zero Click Blocking)
			// -----------------------------------------------------------------
			const scheduleScan = () => {
				needsScan = true;
			};

			const onPointerMove = (e) => {
				pointer.x = e.clientX;
				pointer.y = e.clientY;
				pointer.active = true;
			};

			const onPointerDown = (e) => {
				needsScan = true;
				if (focus || reducedMotion || activeOccluders.length > 0) return;
				const dist = Math.hypot(e.clientX - doom.x, e.clientY - (doom.y - CHAR_H * 0.5));
				if (dist <= 38 && (doom.state === "IDLE" || doom.state === "WALK")) {
					const others = activeLedges.filter((l) => l.visible && l !== doom.ledge);
					startCastSigil(() => {
						if (composerLedge?.visible && Math.random() < 0.45) {
							startBoxGroundDrop();
						} else if (others.length > 0) {
							const dest = others[Math.floor(Math.random() * others.length)];
							startFlight(dest, rand(0.16, 0.84));
						} else {
							startWalk();
						}
					});
				}
			};

			const onDblClick = (e) => {
				if (focus || reducedMotion || activeOccluders.length > 0) return;
				const tag = e.target && e.target.tagName;
				if (tag === "TEXTAREA" || tag === "INPUT" || tag === "A" || tag === "BUTTON" || (e.target && e.target.isContentEditable)) {
					return;
				}
				const cx = e.clientX;
				const cy = e.clientY;
				// Double-click near the bottom floor triggers an upper-box-to-ground drop!
				if (cy >= height - 80) {
					startBoxGroundDrop();
					return;
				}
				const visible = activeLedges.filter((l) => l.visible);
				if (visible.length === 0) return;
				visible.sort((a, b) => {
					const da = Math.hypot(clamp(cx, a.left, a.right) - cx, a.top - cy);
					const db = Math.hypot(clamp(cx, b.left, b.right) - cx, b.top - cy);
					return da - db;
				});
				const target = visible[0];
				const relX = onLedge(target, (cx - target.left) / target.width);
				spawnRune(cx, cy, 15, 0.45);
				if (target === doom.ledge) {
					startWalk(relX);
				} else {
					startJump(target, relX, liveRectsCache);
				}
			};

			const onScroll = (e) => {
				const now = typeof performance !== "undefined" ? performance.now() : Date.now();
				scrollingUntil = now + 185;
				const target = e && e.target;
				const curY = target && typeof target.scrollTop === "number" ? target.scrollTop : window.scrollY || 0;
				doom.scrollDir = curY >= lastScrollY ? 1 : -1;
				lastScrollY = curY;
				doom.pendingScrollSettle = true;
				needsScan = true;
			};

			const onKeyDown = (e) => {
				const tag = e && e.target && e.target.tagName;
				const inInput = tag === "TEXTAREA" || tag === "INPUT" || (e.target && e.target.isContentEditable);
				if (e.altKey && e.shiftKey && e.code === "KeyD" && !e.repeat && !e.ctrlKey && !e.metaKey) {
					focus = !focus;
					try { localStorage.setItem(focusKey, focus ? "1" : "0"); } catch {}
					syncMotion();
					return;
				}
				if (focus) return;
				if (inInput) {
					typingUntil = performance.now() + 1600;
				} else if (e.altKey && !e.shiftKey && (e.code === "KeyD" || (e.key && e.key.toLowerCase() === "d")) && !reducedMotion && !e.repeat) {
					// Option+D / Alt+D triggers the Upper-Box-to-Ground Drop on demand!
					startBoxGroundDrop();
				}
				needsScan = true;
			};

			let resizeTimer = null;
			const onResize = () => {
				clearTimeout(resizeTimer);
				resizeTimer = setTimeout(() => {
					resize();
					needsScan = true;
					if (reducedMotion) drawFrame(0, 0);
				}, 100);
			};

			window.addEventListener("resize", onResize, { passive: true });
			for (const type of ["wheel", "touchmove"]) window.addEventListener(type, markScroll, { passive: true, capture: true });
			window.addEventListener("scroll", onScroll, { passive: true, capture: true });
			window.addEventListener("pointermove", onPointerMove, { passive: true, capture: true });
			window.addEventListener("pointerdown", onPointerDown, { passive: true, capture: true });
			window.addEventListener("dblclick", onDblClick, { passive: true, capture: true });
			window.addEventListener("click", scheduleScan, { passive: true, capture: true });
			window.addEventListener("keydown", onKeyDown, { passive: true, capture: true });

			let observer = null;
			if (typeof MutationObserver === "function" && document.body) {
				observer = new MutationObserver((mutations) => {
					if (mutations.some(m => m.type === "childList" || ["aria-label","data-streaming","data-state"].includes(m.attributeName))) scheduleActivity();
					for (let i = 0; i < mutations.length; i++) {
						const target = mutations[i].target;
						if (target === scene || target === emberCanvas || target === actorCanvas) continue;
						needsScan = true;
						break;
					}
				});
				observer.observe(document.body, {
					childList: true,
					subtree: true,
					attributes: true,
					attributeFilter: ["class", "style", "aria-label", "data-streaming", "data-state", "open", "hidden", "aria-hidden", "aria-expanded"]
				});
			}

			return () => {
				disposed = true;
				clearTimeout(activityTimer);
				document.removeEventListener("visibilitychange", syncMotion);
				clearTimeout(resizeTimer);
				if (rafId && typeof window.cancelAnimationFrame === "function") {
					window.cancelAnimationFrame(rafId);
				}
				if (observer) observer.disconnect();
				window.removeEventListener("resize", onResize);
				for (const type of ["wheel", "touchmove"]) window.removeEventListener(type, markScroll, true);
				window.removeEventListener("scroll", onScroll, true);
				window.removeEventListener("pointermove", onPointerMove, true);
				window.removeEventListener("pointerdown", onPointerDown, true);
				window.removeEventListener("dblclick", onDblClick, true);
				window.removeEventListener("click", scheduleScan, true);
				window.removeEventListener("keydown", onKeyDown, true);
				style.remove();
				scene.remove();
				emberCanvas.remove();
				actorCanvas.remove();
			};
		}

		function apply(ctx) {
			ctx.effect(() => mountDarkLock());
			ctx.effect(() => ctx.theme.overrideTokens(SOURCE, overrides()));
			ctx.effect(() => mountDoomAtmosphere());
		}

		exports.apply = apply;
		exports.inject = ["theme"];
		return module.exports;
	}
});
