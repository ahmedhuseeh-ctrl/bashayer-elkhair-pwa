import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as number, c as union, i as literal, n as array, o as object, r as boolean, s as string, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DwMckXNJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "حصل خطأ غير متوقع. جرّب تعيد تحميل الصفحة.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-3 bg-bg px-6 text-center text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-danger",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "حصل خطأ"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var LS_KEY = "daftar-al-agel.v1";
var DB_NAME = "daftar-al-agel";
var DB_STORE = "snapshots";
var DB_KEY = "state";
var entrySchema = object({
	id: string().min(1),
	kind: _enum(["credit", "payment"]),
	item: string().min(1),
	amount: number().finite().positive().max(1e7),
	createdAt: string().min(1)
});
var customerSchema = object({
	id: string().min(1),
	name: string().min(1),
	phone: string(),
	createdAt: string().min(1),
	sample: boolean().optional(),
	entries: array(entrySchema)
});
var snapshotSchema = object({
	version: literal(1),
	updatedAt: string().min(1),
	customers: array(customerSchema)
});
function roundMoney(value) {
	return Math.round((value + Number.EPSILON) * 100) / 100;
}
function uid() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
	return `id-${Date.now().toString(36)}-${Math.random().toString(16).slice(2)}`;
}
function parseAmount(raw) {
	let text = raw.trim();
	if (!text) return null;
	text = text.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
	text = text.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
	text = text.replace(/\s/g, "");
	if (text.includes(",") && !text.includes(".")) text = text.replace(",", ".");
	text = text.replace(/,/g, "");
	if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;
	const value = Number(text);
	if (!Number.isFinite(value) || value <= 0 || value > 1e7) return null;
	return roundMoney(value);
}
function formatStamp(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return iso;
	return new Intl.DateTimeFormat("ar-EG", {
		numberingSystem: "latn",
		weekday: "short",
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(date);
}
function formatWhen(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return "";
	const now = /* @__PURE__ */ new Date();
	const time = new Intl.DateTimeFormat("ar-EG", {
		numberingSystem: "latn",
		hour: "numeric",
		minute: "2-digit"
	}).format(date);
	if (date.toDateString() === now.toDateString()) return `اليوم ${time}`;
	const yesterday = new Date(now);
	yesterday.setDate(now.getDate() - 1);
	if (date.toDateString() === yesterday.toDateString()) return `أمس ${time}`;
	return `${new Intl.DateTimeFormat("ar-EG", {
		numberingSystem: "latn",
		day: "numeric",
		month: "short"
	}).format(date)}، ${time}`;
}
function customerTotals(customer) {
	let credit = 0;
	let paid = 0;
	for (const entry of customer.entries) if (entry.kind === "credit") credit += entry.amount;
	else paid += entry.amount;
	credit = roundMoney(credit);
	paid = roundMoney(paid);
	return {
		credit,
		paid,
		remaining: roundMoney(credit - paid)
	};
}
function storeTotals(customers) {
	let credit = 0;
	let paid = 0;
	let remaining = 0;
	let active = 0;
	for (const customer of customers) {
		const totals = customerTotals(customer);
		credit += totals.credit;
		paid += totals.paid;
		if (totals.remaining > 0) {
			remaining += totals.remaining;
			active += 1;
		}
	}
	return {
		credit: roundMoney(credit),
		paid: roundMoney(paid),
		remaining: roundMoney(remaining),
		active
	};
}
function sortedEntries(customer) {
	return [...customer.entries].sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
}
function lastEntry(customer) {
	const entries = sortedEntries(customer);
	return entries.length ? entries[entries.length - 1] : null;
}
function balanceLabel(remaining) {
	if (remaining > 0) return "عليه آجل";
	if (remaining < 0) return "له رصيد";
	return "خالص";
}
function stamp(daysAgo, hour, minute) {
	const date = /* @__PURE__ */ new Date();
	date.setDate(date.getDate() - daysAgo);
	date.setHours(hour, minute, 0, 0);
	return date.toISOString();
}
function entry(id, kind, item, amount, daysAgo, hour, minute) {
	return {
		id,
		kind,
		item,
		amount,
		createdAt: stamp(daysAgo, hour, minute)
	};
}
function createSampleSnapshot() {
	const customers = [
		{
			id: "cust-sara",
			name: "سارة إبراهيم",
			phone: "01555666777",
			createdAt: stamp(6, 11, 5),
			sample: true,
			entries: [
				entry("sara-1", "credit", "زيت عباد الشمس 2 لتر", 210, 4, 18, 10),
				entry("sara-2", "credit", "أرز 10 كيلو", 340, 2, 13, 40),
				entry("sara-3", "credit", "سكر 5 كيلو", 165, 0, 9, 15)
			]
		},
		{
			id: "cust-ahmed",
			name: "أحمد محمود",
			phone: "01012345678",
			createdAt: stamp(12, 10, 0),
			sample: true,
			entries: [
				entry("ahmed-1", "credit", "أرز 5 كيلو", 180, 3, 17, 20),
				entry("ahmed-2", "credit", "زيت ذرة 1 لتر", 95, 3, 17, 22),
				entry("ahmed-3", "credit", "سكر 2 كيلو", 70, 2, 19, 5),
				entry("ahmed-4", "payment", "سداد نقدي", 200, 1, 12, 30)
			]
		},
		{
			id: "cust-nourhan",
			name: "نورهان سمير",
			phone: "01112223334",
			createdAt: stamp(8, 16, 12),
			sample: true,
			entries: [entry("nour-1", "credit", "صابون غسيل", 85, 1, 16, 45), entry("nour-2", "credit", "مناديل 3 علب", 30, 1, 16, 46)]
		},
		{
			id: "cust-fatma",
			name: "فاطمة حسن",
			phone: "01123456789",
			createdAt: stamp(9, 9, 40),
			sample: true,
			entries: [
				entry("fatma-1", "credit", "دقيق 10 كيلو", 160, 5, 11, 10),
				entry("fatma-2", "credit", "مكرونة 4 عبوات", 48, 5, 11, 12),
				entry("fatma-3", "payment", "دفعة من الحساب", 100, 3, 20, 5)
			]
		},
		{
			id: "cust-khaled",
			name: "خالد يوسف",
			phone: "01099887766",
			createdAt: stamp(2, 8, 15),
			sample: true,
			entries: [entry("khaled-1", "credit", "خبز بلدي", 15, 2, 8, 20), entry("khaled-2", "payment", "سداد زيادة", 50, 2, 8, 25)]
		},
		{
			id: "cust-mohamed",
			name: "محمد عبد الله",
			phone: "01234567890",
			createdAt: stamp(15, 14, 0),
			sample: true,
			entries: [
				entry("moh-1", "credit", "جبنة بيضاء", 120, 7, 15, 10),
				entry("moh-2", "credit", "شاي 250 جرام", 50, 7, 15, 11),
				entry("moh-3", "credit", "لبن 2 كيس", 36, 7, 15, 12),
				entry("moh-4", "payment", "سداد كامل", 206, 6, 18, 40)
			]
		}
	];
	return {
		version: 1,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
		customers
	};
}
function parseSnapshot(data) {
	const parsed = snapshotSchema.safeParse(data);
	if (!parsed.success) return null;
	const ids = /* @__PURE__ */ new Set();
	for (const customer of parsed.data.customers) {
		if (ids.has(customer.id)) return null;
		ids.add(customer.id);
		const entryIds = /* @__PURE__ */ new Set();
		for (const item of customer.entries) {
			if (entryIds.has(item.id)) return null;
			entryIds.add(item.id);
		}
	}
	return parsed.data;
}
function parseSnapshotJson(text) {
	let data;
	try {
		data = JSON.parse(text);
	} catch {
		return {
			ok: false,
			message: "الملف مش JSON صحيح."
		};
	}
	const snapshot = parseSnapshot(data);
	if (!snapshot) return {
		ok: false,
		message: "الملف مش نسخة احتياطية من دفتر الآجل."
	};
	return {
		ok: true,
		snapshot
	};
}
function readLocalSnapshot() {
	try {
		const raw = localStorage.getItem(LS_KEY);
		if (!raw) return null;
		return parseSnapshot(JSON.parse(raw));
	} catch {
		return null;
	}
}
function writeLocal(snapshot) {
	localStorage.setItem(LS_KEY, JSON.stringify(snapshot));
}
function openDb() {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(DB_NAME, 1);
		request.onupgradeneeded = () => {
			const db = request.result;
			if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error ?? /* @__PURE__ */ new Error("indexedDB"));
	});
}
async function readIdb() {
	if (typeof indexedDB === "undefined") return null;
	const db = await openDb();
	try {
		return await new Promise((resolve, reject) => {
			const request = db.transaction(DB_STORE, "readonly").objectStore(DB_STORE).get(DB_KEY);
			request.onsuccess = () => resolve(parseSnapshot(request.result));
			request.onerror = () => reject(request.error ?? /* @__PURE__ */ new Error("idb get"));
		});
	} finally {
		db.close();
	}
}
async function writeIdb(snapshot) {
	if (typeof indexedDB === "undefined") return;
	const db = await openDb();
	try {
		await new Promise((resolve, reject) => {
			const tx = db.transaction(DB_STORE, "readwrite");
			tx.objectStore(DB_STORE).put(snapshot, DB_KEY);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error ?? /* @__PURE__ */ new Error("idb put"));
		});
	} finally {
		db.close();
	}
}
function pickNewer(a, b) {
	if (!a) return b;
	if (!b) return a;
	return a.updatedAt >= b.updatedAt ? a : b;
}
async function loadSnapshot() {
	const local = readLocalSnapshot();
	let remote = null;
	try {
		remote = await readIdb();
	} catch {
		remote = null;
	}
	const best = pickNewer(local, remote);
	if (!best) return null;
	try {
		if (!local || local.updatedAt < best.updatedAt) writeLocal(best);
	} catch {}
	if (!remote || remote.updatedAt < best.updatedAt) try {
		await writeIdb(best);
	} catch {}
	return best;
}
async function saveSnapshot(snapshot) {
	try {
		writeLocal(snapshot);
	} catch {}
	try {
		await writeIdb(snapshot);
	} catch {}
}
function downloadSnapshot(snapshot) {
	const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	link.href = url;
	link.download = `daftar-al-agel-${day}.json`;
	document.body.append(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
function digitsOnly(value) {
	return value.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/\D/g, "");
}
function matchesQuery(customer, query) {
	const text = query.trim();
	if (!text) return true;
	if (customer.name.toLocaleLowerCase("ar").includes(text.toLocaleLowerCase("ar"))) return true;
	const queryDigits = digitsOnly(text);
	if (queryDigits && digitsOnly(customer.phone).includes(queryDigits)) return true;
	return false;
}
var LedgerContext = (0, import_react.createContext)(null);
function LedgerProvider({ children }) {
	const [snapshot, setSnapshot] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const snapshotRef = (0, import_react.useRef)(null);
	snapshotRef.current = snapshot;
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const local = readLocalSnapshot();
		if (local) {
			snapshotRef.current = local;
			setSnapshot(local);
			setReady(true);
		} else {
			const seeded = createSampleSnapshot();
			snapshotRef.current = seeded;
			setSnapshot(seeded);
			setReady(true);
			saveSnapshot(seeded);
		}
		loadSnapshot().then((loaded) => {
			if (cancelled || !loaded) return;
			const current = snapshotRef.current;
			if (!current || loaded.updatedAt > current.updatedAt) {
				snapshotRef.current = loaded;
				setSnapshot(loaded);
				setReady(true);
			}
		}).catch(() => void 0);
		return () => {
			cancelled = true;
		};
	}, []);
	const commit = (0, import_react.useCallback)((recipe) => {
		const prev = snapshotRef.current;
		if (!prev) return null;
		const next = {
			...recipe(prev),
			version: 1,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		snapshotRef.current = next;
		setSnapshot(next);
		saveSnapshot(next);
		return next;
	}, []);
	const addCustomer = (0, import_react.useCallback)((input) => {
		const customer = {
			id: uid(),
			name: input.name.trim(),
			phone: input.phone.trim(),
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			entries: []
		};
		return commit((prev) => ({
			...prev,
			customers: [customer, ...prev.customers]
		})) ? customer : null;
	}, [commit]);
	const updateCustomer = (0, import_react.useCallback)((id, input) => {
		commit((prev) => ({
			...prev,
			customers: prev.customers.map((customer) => customer.id === id ? {
				...customer,
				name: input.name.trim(),
				phone: input.phone.trim()
			} : customer)
		}));
	}, [commit]);
	const deleteCustomer = (0, import_react.useCallback)((id) => {
		commit((prev) => ({
			...prev,
			customers: prev.customers.filter((customer) => customer.id !== id)
		}));
	}, [commit]);
	const addEntry = (0, import_react.useCallback)((customerId, input) => {
		const entry = {
			id: uid(),
			kind: input.kind,
			item: input.item.trim(),
			amount: input.amount,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		commit((prev) => ({
			...prev,
			customers: prev.customers.map((customer) => customer.id === customerId ? {
				...customer,
				entries: [...customer.entries, entry]
			} : customer)
		}));
	}, [commit]);
	const updateEntry = (0, import_react.useCallback)((customerId, entryId, input) => {
		commit((prev) => ({
			...prev,
			customers: prev.customers.map((customer) => customer.id === customerId ? {
				...customer,
				entries: customer.entries.map((entry) => entry.id === entryId ? {
					...entry,
					item: input.item.trim(),
					amount: input.amount
				} : entry)
			} : customer)
		}));
	}, [commit]);
	const deleteEntry = (0, import_react.useCallback)((customerId, entryId) => {
		commit((prev) => ({
			...prev,
			customers: prev.customers.map((customer) => customer.id === customerId ? {
				...customer,
				entries: customer.entries.filter((entry) => entry.id !== entryId)
			} : customer)
		}));
	}, [commit]);
	const importSnapshot = (0, import_react.useCallback)((incoming) => {
		const next = {
			version: 1,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			customers: incoming.customers
		};
		snapshotRef.current = next;
		setSnapshot(next);
		saveSnapshot(next);
	}, []);
	const clearSample = (0, import_react.useCallback)(() => {
		commit((prev) => ({
			...prev,
			customers: prev.customers.filter((customer) => !customer.sample)
		}));
	}, [commit]);
	const resetAll = (0, import_react.useCallback)(() => {
		commit((prev) => ({
			...prev,
			customers: []
		}));
	}, [commit]);
	const value = (0, import_react.useMemo)(() => ({
		ready,
		customers: snapshot?.customers ?? [],
		hasSample: snapshot?.customers.some((customer) => customer.sample) ?? false,
		snapshot,
		addCustomer,
		updateCustomer,
		deleteCustomer,
		addEntry,
		updateEntry,
		deleteEntry,
		importSnapshot,
		clearSample,
		resetAll
	}), [
		ready,
		snapshot,
		addCustomer,
		updateCustomer,
		deleteCustomer,
		addEntry,
		updateEntry,
		deleteEntry,
		importSnapshot,
		clearSample,
		resetAll
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LedgerContext.Provider, {
		value,
		children
	});
}
function useLedger() {
	const value = (0, import_react.useContext)(LedgerContext);
	if (!value) throw new Error("useLedger must be used inside LedgerProvider");
	return value;
}
function PwaRegister() {
	(0, import_react.useEffect)(() => {
		if (!("serviceWorker" in navigator)) return;
		navigator.serviceWorker.register("/sw.js").catch(() => void 0);
	}, []);
	return null;
}
function useOnline() {
	const [online, setOnline] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const sync = () => setOnline(navigator.onLine);
		sync();
		window.addEventListener("online", sync);
		window.addEventListener("offline", sync);
		return () => {
			window.removeEventListener("online", sync);
			window.removeEventListener("offline", sync);
		};
	}, []);
	return online;
}
var styles_default = "/assets/styles-BTwHbd6A.css";
var APP_NAME = "دفتر الآجل";
var Route$2 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "دفتر الآجل لإدارة حسابات العملاء: المسحوبات، السداد، والمتبقي."
			},
			{
				name: "theme-color",
				content: "#0f766e"
			},
			{
				name: "apple-mobile-web-app-title",
				content: APP_NAME
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "default"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/icon-192.png"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "stylesheet",
				href: styles_default
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "ar",
		dir: "rtl",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LedgerProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PwaRegister, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})] }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$1 = () => import("./routes-9tkLpRUl.mjs");
var Route$1 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./customer._customerId-CCeLhW4y.mjs");
var Route = createFileRoute("/customer/$customerId")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$1.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	CustomerCustomerIdRoute: Route.update({
		id: "/customer/$customerId",
		path: "/customer/$customerId",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-bold",
				children: "الصفحة مش موجودة"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "ارجع لقائمة العملاء."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-5 font-semibold text-primary-fg",
				children: "دفتر الآجل"
			})
		]
	});
}
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: NotFound
	});
}
//#endregion
export { storeTotals as _, balanceLabel as a, downloadSnapshot as c, lastEntry as d, matchesQuery as f, sortedEntries as g, roundMoney as h, useLedger as i, formatStamp as l, parseSnapshotJson as m, Route as n, customerTotals as o, parseAmount as p, useOnline as r, digitsOnly as s, router_exports as t, formatWhen as u };
