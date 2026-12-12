import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { f as matchesQuery, h as roundMoney, p as parseAmount, s as digitsOnly } from "./router-DwMckXNJ.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ledger-dialogs-DBK-zhFv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonStyles = cva("inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50", {
	variants: {
		variant: {
			primary: "bg-primary text-primary-fg hover:bg-primary-hover",
			secondary: "border border-border bg-surface text-fg hover:bg-primary-soft",
			ghost: "bg-transparent text-primary hover:bg-primary-soft",
			danger: "bg-danger-soft text-danger hover:bg-danger hover:text-danger-fg"
		},
		size: {
			md: "h-12 px-4 text-base",
			sm: "h-11 px-3 text-sm"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "md"
	}
});
function Button({ className, variant, size, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn(buttonStyles({
			variant,
			size
		}), className),
		...props
	});
}
function Money({ value, className }) {
	const normalized = Math.abs(value) < .001 ? 0 : roundMoney(value);
	const abs = Math.abs(normalized);
	const formatted = new Intl.NumberFormat("ar-EG", {
		numberingSystem: "latn",
		minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
		maximumFractionDigits: 2
	}).format(abs);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-baseline gap-1 whitespace-nowrap tabular-nums", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			dir: "ltr",
			children: normalized < 0 ? `−${formatted}` : formatted
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ج.م" })]
	});
}
function TextField({ label, hint, error, className, id, ...props }) {
	const autoId = (0, import_react.useId)();
	const fieldId = id ?? autoId;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: fieldId,
			className: "mb-1.5 block text-sm font-semibold",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id: fieldId,
			className: cn("h-12 w-full rounded-2xl border bg-surface px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-primary", error ? "border-danger" : "border-border", className),
			...props
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "alert",
			className: "mt-1.5 text-sm font-semibold text-danger",
			children: error
		}) : hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1.5 text-sm text-muted",
			children: hint
		}) : null
	] });
}
function Modal({ open, onOpenChange, title, description, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "sheet-fade fixed inset-0 z-50 bg-fg/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sheet-in fixed bottom-0 left-1/2 z-50 flex max-h-dvh w-full max-w-lg -translate-x-1/2 flex-col rounded-t-3xl bg-surface shadow-xl outline-none sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:rounded-3xl",
			onOpenAutoFocus: (event) => {
				const root = event.currentTarget;
				if (!(root instanceof HTMLElement)) return;
				const input = root.querySelector("input, textarea, select");
				if (input instanceof HTMLElement) {
					event.preventDefault();
					input.focus();
				}
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 border-b border-border px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-lg font-extrabold text-balance",
						children: title
					}), description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "mt-1 text-sm text-pretty text-muted",
						children: description
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "sr-only",
						children: title
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
					"aria-label": "إغلاق",
					className: "inline-flex size-11 shrink-0 items-center justify-center rounded-2xl text-muted hover:bg-primary-soft hover:text-fg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-y-auto px-5 py-4",
				children
			})]
		})] })
	});
}
function CustomerFormDialog({ open, onOpenChange, title, initial, onSubmit }) {
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setName(initial?.name ?? "");
		setPhone(initial?.phone ?? "");
		setError("");
	}, [open, initial]);
	function handleSubmit(event) {
		event.preventDefault();
		const nextName = name.trim();
		const nextPhone = phone.trim();
		if (nextName.length < 2) {
			setError("اكتب اسم العميل.");
			return;
		}
		if (nextPhone && digitsOnly(nextPhone).length < 8) {
			setError("رقم الهاتف ناقص.");
			return;
		}
		onSubmit({
			name: nextName,
			phone: nextPhone
		});
		onOpenChange(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		onOpenChange,
		title,
		description: "الاسم يظهر في قائمة العملاء، والهاتف للبحث السريع.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "flex flex-col gap-4",
			onSubmit: handleSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "اسم العميل",
					value: name,
					onChange: (event) => setName(event.target.value),
					maxLength: 60,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "رقم الهاتف",
					value: phone,
					onChange: (event) => setPhone(event.target.value),
					inputMode: "tel",
					dir: "ltr",
					maxLength: 20,
					hint: "اختياري"
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "text-sm font-semibold text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "حفظ العميل"
				})
			]
		})
	});
}
function EntryFormDialog({ open, onOpenChange, mode, initial, onSubmit }) {
	const kind = mode === "edit" ? initial?.kind ?? "credit" : mode;
	const [item, setItem] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setItem(initial?.item ?? "");
		setAmount(initial?.amount ?? "");
		setError("");
	}, [open, initial]);
	const title = mode === "credit" ? "إضافة صنف / سجل آجل" : mode === "payment" ? "تسجيل سداد / دفعة" : "تعديل الحركة";
	const description = mode === "edit" ? `التاريخ والساعة اتسجلوا لحظة الإضافة ومش هيتغيروا${initial?.createdAtLabel ? `: ${initial.createdAtLabel}` : "."}` : "التاريخ والساعة بيتسجلوا تلقائيًا من ساعة الجهاز لحظة الحفظ.";
	function handleSubmit(event) {
		event.preventDefault();
		const parsed = parseAmount(amount);
		const name = item.trim() || (kind === "payment" ? "سداد" : "");
		if (!name) {
			setError("اكتب اسم الصنف أو الحاجة.");
			return;
		}
		if (!parsed) {
			setError("اكتب مبلغًا صحيحًا أكبر من صفر.");
			return;
		}
		onSubmit({
			item: name,
			amount: parsed
		});
		onOpenChange(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		onOpenChange,
		title,
		description,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "flex flex-col gap-4",
			onSubmit: handleSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-primary",
					children: kind === "credit" ? "حركة آجل" : "حركة سداد"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: kind === "credit" ? "الحاجة / الصنف" : "البيان",
					value: item,
					onChange: (event) => setItem(event.target.value),
					maxLength: 80,
					placeholder: kind === "payment" ? "سداد" : "مثال: أرز 5 كيلو"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: kind === "credit" ? "السعر (آجل)" : "سداد (دفع كام)",
					value: amount,
					onChange: (event) => setAmount(event.target.value),
					inputMode: "decimal",
					dir: "ltr",
					placeholder: "0"
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "text-sm font-semibold text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: mode === "edit" ? "حفظ التعديل" : "تسجيل"
				})
			]
		})
	});
}
function QuickEntryDialog({ open, onOpenChange, kind, customers, onSubmit }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [customerId, setCustomerId] = (0, import_react.useState)(null);
	const [item, setItem] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setQuery("");
		setCustomerId(null);
		setItem("");
		setAmount("");
		setError("");
	}, [open, kind]);
	const selected = customers.find((customer) => customer.id === customerId) ?? null;
	const filtered = customers.filter((customer) => matchesQuery(customer, query));
	const title = kind === "credit" ? "إضافة صنف / سجل آجل" : "تسجيل سداد / دفعة";
	function handleSubmit(event) {
		event.preventDefault();
		if (!selected) {
			setError("اختار العميل الأول.");
			return;
		}
		const parsed = parseAmount(amount);
		const name = item.trim() || (kind === "payment" ? "سداد" : "");
		if (!name) {
			setError("اكتب اسم الصنف أو الحاجة.");
			return;
		}
		if (!parsed) {
			setError("اكتب مبلغًا صحيحًا أكبر من صفر.");
			return;
		}
		onSubmit(selected.id, {
			item: name,
			amount: parsed
		});
		onOpenChange(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		onOpenChange,
		title,
		description: "اختار العميل، والمبلغ هيتسجل بتاريخ وساعة دلوقتي.",
		children: selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "flex flex-col gap-4",
			onSubmit: handleSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 rounded-2xl bg-primary-soft px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "العميل"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold",
						children: selected.name
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => setCustomerId(null),
						children: "تغيير"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: kind === "credit" ? "الحاجة / الصنف" : "البيان",
					value: item,
					onChange: (event) => setItem(event.target.value),
					maxLength: 80,
					placeholder: kind === "payment" ? "سداد" : "مثال: زيت 1 لتر"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: kind === "credit" ? "السعر (آجل)" : "سداد (دفع كام)",
					value: amount,
					onChange: (event) => setAmount(event.target.value),
					inputMode: "decimal",
					dir: "ltr",
					placeholder: "0"
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "text-sm font-semibold text-danger",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					children: "تسجيل"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
				label: "بحث عن عميل",
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "الاسم أو الهاتف"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex max-h-72 flex-col gap-2 overflow-y-auto",
				children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-2 py-6 text-center text-sm text-muted",
					children: "مفيش عميل بالاسم ده."
				}) : filtered.map((customer) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "flex w-full items-center justify-between gap-3 rounded-2xl border border-border px-4 py-3 text-start hover:border-primary hover:bg-primary-soft",
					onClick: () => {
						setCustomerId(customer.id);
						setError("");
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold",
						children: customer.name
					}), customer.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						dir: "ltr",
						className: "text-sm text-muted",
						children: customer.phone
					}) : null]
				}) }, customer.id))
			})]
		})
	});
}
//#endregion
export { Money as a, Modal as i, CustomerFormDialog as n, QuickEntryDialog as o, EntryFormDialog as r, cn as s, Button as t };
