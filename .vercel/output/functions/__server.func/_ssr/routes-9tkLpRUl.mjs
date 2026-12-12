import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { i as Plus, r as Search } from "../_libs/lucide-react.mjs";
import { _ as storeTotals, a as balanceLabel, c as downloadSnapshot, d as lastEntry, f as matchesQuery, i as useLedger, m as parseSnapshotJson, o as customerTotals, r as useOnline, u as formatWhen } from "./router-DwMckXNJ.mjs";
import { a as Money, i as Modal, n as CustomerFormDialog, o as QuickEntryDialog, s as cn, t as Button } from "./ledger-dialogs-DBK-zhFv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-9tkLpRUl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HomeScreen() {
	const ledger = useLedger();
	const online = useOnline();
	const [query, setQuery] = (0, import_react.useState)("");
	const [onlyDebtors, setOnlyDebtors] = (0, import_react.useState)(false);
	const [customerOpen, setCustomerOpen] = (0, import_react.useState)(false);
	const [quick, setQuick] = (0, import_react.useState)(null);
	const [toolsOpen, setToolsOpen] = (0, import_react.useState)(false);
	const [toolStep, setToolStep] = (0, import_react.useState)("menu");
	const [importError, setImportError] = (0, import_react.useState)("");
	const [pendingImport, setPendingImport] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)("");
	const fileRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!notice) return;
		const timer = window.setTimeout(() => setNotice(""), 2800);
		return () => window.clearTimeout(timer);
	}, [notice]);
	const totals = storeTotals(ledger.customers);
	const owedBack = ledger.customers.reduce((sum, customer) => {
		const remaining = customerTotals(customer).remaining;
		return remaining < 0 ? sum + Math.abs(remaining) : sum;
	}, 0);
	const visible = ledger.customers.filter((customer) => matchesQuery(customer, query)).filter((customer) => !onlyDebtors || customerTotals(customer).remaining > 0).sort((a, b) => {
		const aTime = lastEntry(a)?.createdAt ?? a.createdAt;
		return (lastEntry(b)?.createdAt ?? b.createdAt).localeCompare(aTime);
	});
	function openTools() {
		setToolStep("menu");
		setImportError("");
		setPendingImport(null);
		setToolsOpen(true);
	}
	async function onImportFile(file) {
		const result = parseSnapshotJson(await file.text());
		if (!result.ok) {
			setPendingImport(null);
			setImportError(result.message);
			setToolStep("import");
			return;
		}
		setImportError("");
		setPendingImport(result.snapshot);
		setToolStep("import");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh w-full max-w-6xl px-4 py-5 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-5 flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/icon-192.png",
						alt: "",
						width: 48,
						height: 48,
						className: "size-12 rounded-2xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-extrabold text-balance",
							children: "دفتر الآجل"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "حسابات العملاء، المسحوبات والسداد"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						size: "sm",
						onClick: openTools,
						children: "أدوات"
					})
				]
			}),
			!online ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 rounded-2xl bg-accent-soft px-4 py-3 text-sm font-semibold text-accent",
				children: "أنت غير متصل. الدفتر شغال من البيانات المحفوظة على الجهاز."
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "mb-4 rounded-2xl bg-primary-soft px-4 py-3 text-sm font-semibold text-primary",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid items-start gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 lg:sticky lg:top-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-3xl bg-primary px-5 py-5 text-primary-fg shadow-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-primary-fg/85",
									children: "إجمالي الأجل عند الكل"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-4xl font-extrabold tracking-tight",
									children: ledger.ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: totals.remaining }) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm",
									children: ledger.ready ? `${totals.active} عملاء عليهم آجل من ${ledger.customers.length}` : "جاري حساب الأرصدة"
								}),
								ledger.ready && owedBack > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-primary-fg/90",
									children: ["رصيد زيادة للعملاء: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: owedBack })]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 grid grid-cols-2 gap-2 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "tone-chip rounded-2xl px-3 py-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-primary-fg/80",
											children: "مجموع المسحوبات"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-bold",
											children: ledger.ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: totals.credit }) : "—"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "tone-chip rounded-2xl px-3 py-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-primary-fg/80",
											children: "إجمالي السداد"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-bold",
											children: ledger.ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: totals.paid }) : "—"
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "ابحث بالاسم أو رقم الهاتف",
								"aria-label": "ابحث بالاسم أو رقم الهاتف",
								className: "h-12 w-full rounded-2xl border border-border bg-surface ps-12 pe-4 outline-none focus-visible:ring-2 focus-visible:ring-primary"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							onClick: () => setCustomerOpen(true),
							disabled: !ledger.ready,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-5" }), "إضافة عميل جديد"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								className: "h-auto min-h-11 whitespace-normal px-2 text-center leading-snug",
								disabled: !ledger.ready || ledger.customers.length === 0,
								onClick: () => setQuick("credit"),
								children: "إضافة صنف / سجل آجل"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								className: "h-auto min-h-11 whitespace-normal px-2 text-center leading-snug",
								disabled: !ledger.ready || ledger.customers.length === 0,
								onClick: () => setQuick("payment"),
								children: "تسجيل سداد / دفعة"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-extrabold",
							children: "العملاء"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": onlyDebtors,
							onClick: () => setOnlyDebtors((value) => !value),
							className: cn("h-11 rounded-2xl px-4 text-sm font-semibold", onlyDebtors ? "bg-primary text-primary-fg" : "bg-surface text-fg border border-border"),
							children: "اللي عليهم آجل فقط"
						})]
					}),
					ledger.hasSample ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between gap-3 rounded-2xl border border-accent bg-accent-soft px-4 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: "بيانات تجريبية"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex h-11 shrink-0 items-center font-bold text-primary",
							onClick: () => {
								setToolStep("clear");
								setToolsOpen(true);
							},
							children: "مسحها"
						})]
					}) : null,
					!ledger.ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-2xl bg-line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-2xl bg-line" })]
					}) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-dashed border-border bg-surface px-5 py-10 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-bold",
							children: query.trim() ? "مفيش نتيجة للبحث" : "لسه مفيش عملاء"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: query.trim() ? "جرّب اسم أو رقم تاني." : "أضف أول عميل وابدأ سجل الآجل."
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-3",
						children: visible.map((customer) => {
							const row = customerTotals(customer);
							const recent = lastEntry(customer);
							const preview = recent ? `${recent.kind === "payment" ? "سداد" : recent.item} · ${formatWhen(recent.createdAt)}` : "لا توجد حركة بعد";
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/customer/$customerId",
								params: { customerId: customer.id },
								className: "flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-primary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-lg font-extrabold text-primary",
										children: customer.name.trim().charAt(0)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block truncate font-extrabold",
												children: customer.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 block truncate text-sm text-muted",
												children: preview
											}),
											customer.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												dir: "ltr",
												className: "mt-0.5 block text-right text-xs text-muted",
												children: customer.phone
											}) : null
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "shrink-0 text-left",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
											value: row.remaining,
											className: cn("block text-base font-extrabold", row.remaining > 0 ? "text-primary" : row.remaining < 0 ? "text-accent" : "text-muted")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-0.5 block text-xs font-semibold text-muted",
											children: balanceLabel(row.remaining)
										})]
									})
								]
							}) }, customer.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-center text-xs text-muted",
						children: "محفوظ على هذا الجهاز. صدّر نسخة JSON قبل ما تمسح البيانات."
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerFormDialog, {
				open: customerOpen,
				onOpenChange: setCustomerOpen,
				title: "إضافة عميل جديد",
				onSubmit: (value) => {
					const created = ledger.addCustomer(value);
					if (created) setNotice(`اتضاف ${created.name}. افتح حسابه وسجّل أول حركة.`);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickEntryDialog, {
				open: quick !== null,
				onOpenChange: (open) => {
					if (!open) setQuick(null);
				},
				kind: quick ?? "credit",
				customers: ledger.customers,
				onSubmit: (customerId, value) => {
					if (!quick) return;
					ledger.addEntry(customerId, {
						...value,
						kind: quick
					});
					const name = ledger.customers.find((customer) => customer.id === customerId)?.name ?? "العميل";
					setNotice(quick === "credit" ? `اتسجل صنف آجل على ${name}.` : `اتسجل سداد على ${name}.`);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
				open: toolsOpen,
				onOpenChange: setToolsOpen,
				title: toolStep === "menu" ? "أدوات الدفتر" : toolStep === "import" ? "استيراد نسخة" : toolStep === "clear" ? "مسح التجريبي" : "تصفير الدفتر",
				description: toolStep === "menu" ? "البيانات على جهازك. النسخة الاحتياطية ملف JSON تقدر ترجّعه في أي وقت." : void 0,
				children: [
					toolStep === "menu" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								disabled: !ledger.snapshot,
								onClick: () => {
									if (!ledger.snapshot) return;
									downloadSnapshot(ledger.snapshot);
									setNotice("اتحمّلت النسخة الاحتياطية.");
									setToolsOpen(false);
								},
								children: "تصدير نسخة احتياطية"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								onClick: () => {
									setImportError("");
									setPendingImport(null);
									fileRef.current?.click();
								},
								children: "استيراد نسخة احتياطية"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								accept: "application/json,.json",
								className: "sr-only",
								onChange: (event) => {
									const file = event.target.files?.[0];
									event.target.value = "";
									if (file) onImportFile(file);
								}
							}),
							ledger.hasSample ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								onClick: () => setToolStep("clear"),
								children: "مسح البيانات التجريبية"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "danger",
								onClick: () => setToolStep("reset"),
								children: "تصفير الدفتر"
							})
						]
					}) : null,
					toolStep === "import" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							importError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "text-sm font-semibold text-danger",
								children: importError
							}) : null,
							pendingImport ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm",
								children: [
									"الملف فيه ",
									pendingImport.customers.length,
									" عميل. الاستيراد هيستبدل الدفتر الحالي على الجهاز ده."
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => {
									ledger.importSnapshot(pendingImport);
									setToolsOpen(false);
									setNotice("تم استيراد النسخة الاحتياطية.");
								},
								children: "استبدال الدفتر"
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "اختار ملف JSON اتصدر من دفتر الآجل."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => setToolStep("menu"),
								children: "رجوع"
							})
						]
					}) : null,
					toolStep === "clear" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: "هيتمسح العملاء التجريبيين بس. أي عميل أنت ضفته هيفضل."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "danger",
								onClick: () => {
									ledger.clearSample();
									setToolsOpen(false);
									setNotice("اتمسحت البيانات التجريبية.");
								},
								children: "مسح التجريبي"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => setToolStep("menu"),
								children: "إلغاء"
							})
						]
					}) : null,
					toolStep === "reset" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: "هيتمسح كل العملاء وكل الحركات من الجهاز ده. متقدرش ترجعها غير من نسخة احتياطية."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "danger",
								onClick: () => {
									ledger.resetAll();
									setToolsOpen(false);
									setNotice("الدفتر فاضي دلوقتي.");
								},
								children: "مسح الكل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => setToolStep("menu"),
								children: "إلغاء"
							})
						]
					}) : null
				]
			})
		]
	});
}
var SplitComponent = HomeScreen;
//#endregion
export { SplitComponent as component };
