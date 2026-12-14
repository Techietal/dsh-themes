// Native DSH General Settings contribution (appended after the theme modules).
const { createElement: h, useSyncExternalStore } = require("react");

const STORAGE_KEY = "dsh-local-active-theme";
const DEFAULT_THEME_ID = "dsh-local-doom-theme";
const SWITCHER_CONTAINER_ID = "dsh-custom-theme-switcher";

const THEME_CATALOG = [
	{
		id: "dsh-local-doom-theme",
		name: "Doctor Doom",
		subtitle: "Dark · Doomsday companion",
		swatches: ["#0b1216", "#1d2d28", "#e88b42"]
	},
	{
		id: "dsh-local-blossom-theme",
		name: "Cherry Blossom",
		subtitle: "Light · Falling petals & trees",
		swatches: ["#f7fbff", "#f6a9c3", "#e8789e"]
	},
	{
		id: "dsh-local-sakura-theme",
		name: "Sakura Meadow",
		subtitle: "Light · Sky & ledge petals",
		swatches: ["#def0ff", "#f8b9ce", "#6db574"]
	},
	{
		id: "dsh-local-winter-theme",
		name: "Winter Night",
		subtitle: "Dark · Snowfall & frost",
		swatches: ["#0c1726", "#234263", "#8cd1f8"]
	},
	{
		id: "dsh-local-claude-theme",
		name: "Claude Warm",
		subtitle: "Warm · Cream & terracotta",
		swatches: ["#f5f0e8", "#e8dfd1", "#c96442"]
	},
	{
		id: "none",
		name: "Default",
		subtitle: "Standard dsh theme",
		swatches: ["#1e2228", "#4d6bfe", "#e6ebf2"]
	}
];

const SWITCHER_CSS = `
#${SWITCHER_CONTAINER_ID} {
	margin-top: 14px;
	padding-top: 14px;
	border-top: 1px solid var(--dsw-alias-border-l1, rgba(128, 128, 128, 0.22));
	font-family: inherit;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-header {
	display: flex;
	align-items: baseline;
	justify-content: space-between;
	gap: 8px;
	margin-bottom: 10px;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-title {
	font-size: 13px;
	font-weight: 600;
	color: var(--dsw-alias-label-primary, inherit);
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-hint {
	font-size: 11px;
	color: var(--dsw-alias-label-tertiary, rgba(140, 148, 158, 0.9));
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
	gap: 8px;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-card {
	appearance: none;
	display: flex;
	align-items: center;
	gap: 10px;
	width: 100%;
	padding: 9px 10px;
	border-radius: 10px;
	border: 1px solid var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.28));
	background: var(--dsw-alias-bg-layer-2, rgba(128, 128, 128, 0.08));
	color: var(--dsw-alias-label-primary, inherit);
	text-align: left;
	cursor: pointer;
	transition: border-color 140ms ease, background-color 140ms ease, transform 100ms ease;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-card:hover {
	border-color: var(--dsw-alias-brand-primary, #3b82f6);
	background: var(--dsw-alias-interactive-bg-hover-solid, rgba(128, 128, 128, 0.14));
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-card:active {
	transform: scale(0.985);
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-card[aria-pressed="true"] {
	border-color: var(--dsw-alias-brand-primary, #3b82f6);
	box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary, #3b82f6);
	background: var(--dsw-alias-button-ghost-active-fill, rgba(59, 130, 246, 0.14));
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-swatch {
	flex: 0 0 26px;
	width: 26px;
	height: 26px;
	border-radius: 7px;
	overflow: hidden;
	display: flex;
	flex-direction: column;
	border: 1px solid rgba(128, 128, 128, 0.35);
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-swatch span {
	flex: 1;
	display: block;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-meta {
	min-width: 0;
	flex: 1;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-name {
	display: block;
	font-size: 12.5px;
	font-weight: 600;
	line-height: 1.25;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-sub {
	display: block;
	font-size: 10.5px;
	line-height: 1.25;
	color: var(--dsw-alias-label-tertiary, rgba(140, 148, 158, 0.9));
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	margin-top: 1px;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-check {
	flex: 0 0 auto;
	font-size: 12px;
	font-weight: 700;
	color: var(--dsw-alias-brand-primary, #3b82f6);
	opacity: 0;
}
#${SWITCHER_CONTAINER_ID} .dsh-ts-card[aria-pressed="true"] .dsh-ts-check {
	opacity: 1;
}
`;

function readSavedTheme() {
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (raw && THEME_CATALOG.some((t) => t.id === raw)) return raw;
	} catch (_) {}
	return DEFAULT_THEME_ID;
}

function saveTheme(id) {
	try {
		window.localStorage.setItem(STORAGE_KEY, id);
	} catch (_) {}
}

function apply(hostCtx) {
	let activeThemeId = readSavedTheme();
	let activeCleanups = [];
	const listeners = new Set();

	function disposeActiveTheme() {
		for (const dispose of activeCleanups.splice(0).reverse()) {
			try {
				dispose();
			} catch (error) {
				console.warn("DSH custom theme cleanup failed", error);
			}
		}
	}

	function mountTheme(themeId) {
		const theme = __THEME_MODULES__[themeId];
		if (!theme) return true;

		const scopedCtx = {
			theme: hostCtx.theme,
			effect(mount) {
				const dispose = mount();
				if (typeof dispose === "function") activeCleanups.push(dispose);
				return dispose;
			}
		};
		try {
			theme.apply(scopedCtx);
		} catch (error) {
			disposeActiveTheme();
			console.error("Could not apply DSH custom theme", themeId, error);
			return false;
		}
		return true;
	}

	function selectTheme(themeId) {
		if (themeId === activeThemeId) return;
		disposeActiveTheme();
		activeThemeId = mountTheme(themeId) ? themeId : "none";
		saveTheme(activeThemeId);
		for (const listener of listeners) listener();
	}

	const subscribe = (listener) => {
		listeners.add(listener);
		return () => listeners.delete(listener);
	};
	const getSnapshot = () => activeThemeId;

	function ThemeSwitcher() {
		const selectedTheme = useSyncExternalStore(subscribe, getSnapshot);
		return h("section", {
			id: SWITCHER_CONTAINER_ID,
			"aria-labelledby": "dsh-custom-theme-title"
		},
			h("style", null, SWITCHER_CSS),
			h("div", { className: "dsh-ts-header" },
				h("span", { id: "dsh-custom-theme-title", className: "dsh-ts-title" }, "Custom Themes"),
				h("span", { className: "dsh-ts-hint" }, "Applies instantly")
			),
			h("div", { className: "dsh-ts-grid" }, THEME_CATALOG.map((theme) =>
				h("button", {
					key: theme.id,
					type: "button",
					className: "dsh-ts-card",
					"aria-pressed": theme.id === selectedTheme,
					onClick: () => selectTheme(theme.id)
				},
					h("span", { className: "dsh-ts-swatch", "aria-hidden": true },
						theme.swatches.map((color) => h("span", { key: color, style: { background: color } }))
					),
					h("span", { className: "dsh-ts-meta" },
						h("span", { className: "dsh-ts-name" }, theme.name),
						h("span", { className: "dsh-ts-sub" }, theme.subtitle)
					),
					h("span", { className: "dsh-ts-check", "aria-hidden": true }, "✓")
				)
			))
		);
	}

	hostCtx.effect(() => {
		if (!mountTheme(activeThemeId)) {
			activeThemeId = "none";
			saveTheme(activeThemeId);
		}
		return disposeActiveTheme;
	});
	hostCtx.slots.inject("settings.general.item", () => hostCtx.slots.register({
		name: "settings.general.item",
		id: "dsh-custom-themes",
		order: 10.5
	}, ThemeSwitcher));
}

exports.apply = apply;
exports.inject = ["theme", "slots"];
