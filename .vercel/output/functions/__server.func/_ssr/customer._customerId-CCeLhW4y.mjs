import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as Pencil, o as ArrowRight } from "../_libs/lucide-react.mjs";
import { a as balanceLabel, g as sortedEntries, i as useLedger, l as formatStamp, n as Route, o as customerTotals } from "./router-DwMckXNJ.mjs";
import { a as Money, i as Modal, n as CustomerFormDialog, r as EntryFormDialog, s as cn, t as Button } from "./ledger-dialogs-DBK-zhFv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/customer._customerId-CCeLhW4y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CustomerScreen({ customerId }) {
	const ledger = useLedger();
	const navigate = useNavigate();
	const customer = ledger.customers.find((item) => item.id === customerId) ?? null;
	const [creditOpen, setCreditOpen] = (0, import_react.useState)(false);
	const [paymentOpen, setPaymentOpen] = (0, import_react.useState)(false);
	const [editCustomer, setEditCustomer] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [pendingDelete, setPendingDelete] = (0, import_react.useState)(null);
	const [removed, setRemoved] = (0, import_react.useState)(false);
	const [deleteAccount, setDeleteAccount] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!customer) return;
		const previous = document.title;
		document.title = `${customer.name} · دفتر الآجل`;
		return () => {
			document.title = previous;
		};
	}, [customer]);
	if (removed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto flex min-h-dvh max-w-md items-center justify-center px-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-bold",
			children: "جاري الرجوع للقائمة"
		})
	});
	if (!ledger.ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh max-w-3xl px-4 py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-12 w-40 animate-pulse rounded-2xl bg-line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-36 animate-pulse rounded-3xl bg-line" })]
	});
	if (!customer) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-extrabold",
				children: "العميل مش موجود"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "ممكن يكون اتمسح من الدفتر."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-5 font-semibold text-primary-fg",
				children: "رجوع للقائمة"
			})
		]
	});
	const totals = customerTotals(customer);
	const entries = sortedEntries(customer);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-dvh w-full max-w-3xl px-4 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-20 -mx-4 border-b border-border bg-bg/95 px-4 py-3 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							"aria-label": "رجوع إلى القائمة",
							className: "inline-flex size-11 items-center justify-center rounded-2xl border border-border bg-surface",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "truncate text-xl font-extrabold",
								children: customer.name
							}), customer.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								dir: "ltr",
								href: `tel:${customer.phone}`,
								className: "text-sm font-semibold text-primary",
								children: customer.phone
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: "بدون هاتف"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "تعديل بيانات العميل",
							onClick: () => setEditCustomer(true),
							className: "inline-flex size-11 items-center justify-center rounded-2xl border border-border bg-surface",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 rounded-2xl bg-primary px-4 py-3 text-primary-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-primary-fg/85",
							children: "المتبقي كام / إجمالي اللي عليه"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-3xl font-extrabold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value: totals.remaining })
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-primary-fg/15 px-3 py-1 text-sm font-bold",
							children: balanceLabel(totals.remaining)
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-2 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "h-auto min-h-12 px-3 py-2 text-center leading-tight",
					onClick: () => setCreditOpen(true),
					children: "+ إضافة صنف / سجل آجل"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					className: "h-auto min-h-12 px-3 py-2 text-center leading-tight",
					onClick: () => setPaymentOpen(true),
					children: "تسجيل سداد / دفعة"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 mb-3 text-lg font-extrabold",
				children: "سجل الحساب"
			}),
			entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl border border-dashed border-border bg-surface px-4 py-8 text-center text-sm text-muted",
				children: "لسه مفيش حركة. أضف صنف آجل أو سجّل سداد، والتاريخ والساعة هيتسجلوا لوحدهم."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-3",
				children: entries.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: cn("rounded-2xl border p-4 shadow-sm", entry.kind === "credit" ? "border-border bg-surface" : "border-primary bg-primary-soft"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-bold text-muted",
								children: ["م ", index + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("rounded-full px-3 py-1 text-xs font-extrabold", entry.kind === "credit" ? "bg-accent-soft text-accent" : "bg-primary text-primary-fg"),
								children: entry.kind === "credit" ? "آجل" : "سداد"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-3 grid gap-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "الحاجة / الصنف",
									value: entry.item
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "السعر (آجل)",
									value: entry.kind === "credit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										value: entry.amount,
										className: "font-extrabold"
									}) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "سداد (دفع كام)",
									value: entry.kind === "payment" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, {
										value: entry.amount,
										className: "font-extrabold text-primary"
									}) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "التاريخ والساعة",
									value: formatStamp(entry.createdAt)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								size: "sm",
								onClick: () => setEditing(entry),
								children: "تعديل"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "danger",
								size: "sm",
								onClick: () => setPendingDelete(entry),
								children: "حذف"
							})]
						})
					]
				}, entry.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
						label: "مجموع المسحوبات",
						value: totals.credit
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
						label: "إجمالي السداد (دفع كام)",
						value: totals.paid
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCard, {
						label: "المتبقي كام / إجمالي اللي عليه",
						value: totals.remaining,
						emphasis: true
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "w-full text-danger",
					onClick: () => setDeleteAccount(true),
					children: "حذف العميل وكل حركاته"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerFormDialog, {
				open: editCustomer,
				onOpenChange: setEditCustomer,
				title: "تعديل بيانات العميل",
				initial: {
					name: customer.name,
					phone: customer.phone
				},
				onSubmit: (value) => ledger.updateCustomer(customer.id, value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryFormDialog, {
				open: creditOpen,
				onOpenChange: setCreditOpen,
				mode: "credit",
				onSubmit: (value) => ledger.addEntry(customer.id, {
					...value,
					kind: "credit"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryFormDialog, {
				open: paymentOpen,
				onOpenChange: setPaymentOpen,
				mode: "payment",
				onSubmit: (value) => ledger.addEntry(customer.id, {
					...value,
					kind: "payment"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryFormDialog, {
				open: editing !== null,
				onOpenChange: (open) => {
					if (!open) setEditing(null);
				},
				mode: "edit",
				initial: editing ? {
					item: editing.item,
					amount: String(editing.amount),
					kind: editing.kind,
					createdAtLabel: formatStamp(editing.createdAt)
				} : void 0,
				onSubmit: (value) => {
					if (!editing) return;
					ledger.updateEntry(customer.id, editing.id, value);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
				open: pendingDelete !== null,
				onOpenChange: (open) => {
					if (!open) setPendingDelete(null);
				},
				title: "حذف الحركة؟",
				description: "هيتمسح السطر ويتعيد حساب المسحوبات والسداد والمتبقي.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: pendingDelete ? `${pendingDelete.item} — ${formatStamp(pendingDelete.createdAt)}` : ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "danger",
							onClick: () => {
								if (!pendingDelete) return;
								ledger.deleteEntry(customer.id, pendingDelete.id);
								setPendingDelete(null);
							},
							children: "حذف"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => setPendingDelete(null),
							children: "إلغاء"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
				open: deleteAccount,
				onOpenChange: setDeleteAccount,
				title: "حذف العميل؟",
				description: "هيتمسح الحساب وكل الأصناف والدفعات، والمتبقي الكلي هيتحدّث.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "danger",
						onClick: () => {
							setRemoved(true);
							ledger.deleteCustomer(customer.id);
							navigate({ to: "/" });
						},
						children: ["حذف ", customer.name]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => setDeleteAccount(false),
						children: "إلغاء"
					})]
				})
			})
		]
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-end font-semibold",
			children: value
		})]
	});
}
function SummaryCard({ label, value, emphasis = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("rounded-2xl border px-4 py-4", emphasis ? "border-primary bg-primary text-primary-fg" : "border-border bg-surface"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("text-sm font-semibold leading-snug", emphasis ? "text-primary-fg/85" : "text-muted"),
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-2xl font-extrabold",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Money, { value })
		})]
	});
}
function CustomerPage() {
	const { customerId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomerScreen, { customerId });
}
//#endregion
export { CustomerPage as component };
