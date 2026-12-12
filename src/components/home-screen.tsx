import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import {
  balanceLabel,
  customerTotals,
  downloadSnapshot,
  formatWhen,
  lastEntry,
  matchesQuery,
  parseSnapshotJson,
  storeTotals,
  type EntryKind,
  type Snapshot,
} from "@/lib/ledger";
import { useLedger } from "@/components/ledger-context";
import { CustomerFormDialog, QuickEntryDialog } from "@/components/ledger-dialogs";
import { useOnline } from "@/components/pwa";
import { Button, cn, Modal, Money } from "@/components/ui";

export function HomeScreen() {
  const ledger = useLedger();
  const online = useOnline();
  const [query, setQuery] = useState("");
  const [onlyDebtors, setOnlyDebtors] = useState(false);
  const [customerOpen, setCustomerOpen] = useState(false);
  const [quick, setQuick] = useState<EntryKind | null>(null);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [toolStep, setToolStep] = useState<"menu" | "import" | "clear" | "reset">("menu");
  const [importError, setImportError] = useState("");
  const [pendingImport, setPendingImport] = useState<Snapshot | null>(null);
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const totals = storeTotals(ledger.customers);
  const owedBack = ledger.customers.reduce((sum, customer) => {
    const remaining = customerTotals(customer).remaining;
    return remaining < 0 ? sum + Math.abs(remaining) : sum;
  }, 0);
  const visible = ledger.customers
    .filter((customer) => matchesQuery(customer, query))
    .filter((customer) => !onlyDebtors || customerTotals(customer).remaining > 0)
    .sort((a, b) => {
      const aTime = lastEntry(a)?.createdAt ?? a.createdAt;
      const bTime = lastEntry(b)?.createdAt ?? b.createdAt;
      return bTime.localeCompare(aTime);
    });

  function openTools() {
    setToolStep("menu");
    setImportError("");
    setPendingImport(null);
    setToolsOpen(true);
  }

  async function onImportFile(file: File) {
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

  return (
    <main className="mx-auto min-h-dvh w-full max-w-6xl px-4 py-5 sm:px-6">
      <header className="mb-5 flex items-center gap-3">
        <img src="/icon-192.png" alt="" width={48} height={48} className="size-12 rounded-2xl" />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold text-balance">دفتر الآجل</h1>
          <p className="text-sm text-muted">حسابات العملاء، المسحوبات والسداد</p>
        </div>
        <Button variant="secondary" size="sm" onClick={openTools}>
          أدوات
        </Button>
      </header>

      {!online ? (
        <p className="mb-4 rounded-2xl bg-accent-soft px-4 py-3 text-sm font-semibold text-accent">
          أنت غير متصل. الدفتر شغال من البيانات المحفوظة على الجهاز.
        </p>
      ) : null}
      {notice ? (
        <p role="status" className="mb-4 rounded-2xl bg-primary-soft px-4 py-3 text-sm font-semibold text-primary">
          {notice}
        </p>
      ) : null}

      <section className="grid items-start gap-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <div className="flex flex-col gap-4 lg:sticky lg:top-4">
          <article className="rounded-3xl bg-primary px-5 py-5 text-primary-fg shadow-sm">
            <p className="text-sm font-semibold text-primary-fg/85">إجمالي الأجل عند الكل</p>
            <p className="mt-2 text-4xl font-extrabold tracking-tight">
              {ledger.ready ? <Money value={totals.remaining} /> : "—"}
            </p>
            <p className="mt-2 text-sm">
              {ledger.ready ? `${totals.active} عملاء عليهم آجل من ${ledger.customers.length}` : "جاري حساب الأرصدة"}
            </p>
            {ledger.ready && owedBack > 0 ? (
              <p className="mt-1 text-sm text-primary-fg/90">
                رصيد زيادة للعملاء: <Money value={owedBack} />
              </p>
            ) : null}
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="tone-chip rounded-2xl px-3 py-2">
                <p className="text-primary-fg/80">مجموع المسحوبات</p>
                <p className="mt-1 font-bold">{ledger.ready ? <Money value={totals.credit} /> : "—"}</p>
              </div>
              <div className="tone-chip rounded-2xl px-3 py-2">
                <p className="text-primary-fg/80">إجمالي السداد</p>
                <p className="mt-1 font-bold">{ledger.ready ? <Money value={totals.paid} /> : "—"}</p>
              </div>
            </div>
          </article>

          <div className="relative">
            <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث بالاسم أو رقم الهاتف"
              aria-label="ابحث بالاسم أو رقم الهاتف"
              className="h-12 w-full rounded-2xl border border-border bg-surface ps-12 pe-4 outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>

          <Button onClick={() => setCustomerOpen(true)} disabled={!ledger.ready}>
            <Plus className="size-5" />
            إضافة عميل جديد
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="h-auto min-h-11 whitespace-normal px-2 text-center leading-snug"
              disabled={!ledger.ready || ledger.customers.length === 0}
              onClick={() => setQuick("credit")}
            >
              إضافة صنف / سجل آجل
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="h-auto min-h-11 whitespace-normal px-2 text-center leading-snug"
              disabled={!ledger.ready || ledger.customers.length === 0}
              onClick={() => setQuick("payment")}
            >
              تسجيل سداد / دفعة
            </Button>
          </div>
        </div>

        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold">العملاء</h2>
            <button
              type="button"
              aria-pressed={onlyDebtors}
              onClick={() => setOnlyDebtors((value) => !value)}
              className={cn(
                "h-11 rounded-2xl px-4 text-sm font-semibold",
                onlyDebtors ? "bg-primary text-primary-fg" : "bg-surface text-fg border border-border",
              )}
            >
              اللي عليهم آجل فقط
            </button>
          </div>

          {ledger.hasSample ? (
            <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl border border-accent bg-accent-soft px-4 py-3 text-sm">
              <p className="font-bold">بيانات تجريبية</p>
              <button
                type="button"
                className="inline-flex h-11 shrink-0 items-center font-bold text-primary"
                onClick={() => {
                  setToolStep("clear");
                  setToolsOpen(true);
                }}
              >
                مسحها
              </button>
            </div>
          ) : null}

          {!ledger.ready ? (
            <div className="space-y-3" aria-hidden="true">
              <div className="h-24 animate-pulse rounded-2xl bg-line" />
              <div className="h-24 animate-pulse rounded-2xl bg-line" />
            </div>
          ) : visible.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border bg-surface px-5 py-10 text-center">
              <p className="font-bold">{query.trim() ? "مفيش نتيجة للبحث" : "لسه مفيش عملاء"}</p>
              <p className="mt-1 text-sm text-muted">
                {query.trim() ? "جرّب اسم أو رقم تاني." : "أضف أول عميل وابدأ سجل الآجل."}
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {visible.map((customer) => {
                const row = customerTotals(customer);
                const recent = lastEntry(customer);
                const preview = recent
                  ? `${recent.kind === "payment" ? "سداد" : recent.item} · ${formatWhen(recent.createdAt)}`
                  : "لا توجد حركة بعد";
                return (
                  <li key={customer.id}>
                    <Link
                      to="/customer/$customerId"
                      params={{ customerId: customer.id }}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 shadow-sm transition-colors hover:border-primary"
                    >
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-lg font-extrabold text-primary">
                        {customer.name.trim().charAt(0)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-extrabold">{customer.name}</span>
                        <span className="mt-0.5 block truncate text-sm text-muted">{preview}</span>
                        {customer.phone ? (
                          <span dir="ltr" className="mt-0.5 block text-right text-xs text-muted">
                            {customer.phone}
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 text-left">
                        <Money
                          value={row.remaining}
                          className={cn(
                            "block text-base font-extrabold",
                            row.remaining > 0 ? "text-primary" : row.remaining < 0 ? "text-accent" : "text-muted",
                          )}
                        />
                        <span className="mt-0.5 block text-xs font-semibold text-muted">{balanceLabel(row.remaining)}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-6 text-center text-xs text-muted">محفوظ على هذا الجهاز. صدّر نسخة JSON قبل ما تمسح البيانات.</p>
        </section>
      </section>

      <CustomerFormDialog
        open={customerOpen}
        onOpenChange={setCustomerOpen}
        title="إضافة عميل جديد"
        onSubmit={(value) => {
          const created = ledger.addCustomer(value);
          if (created) setNotice(`اتضاف ${created.name}. افتح حسابه وسجّل أول حركة.`);
        }}
      />
      <QuickEntryDialog
        open={quick !== null}
        onOpenChange={(open) => {
          if (!open) setQuick(null);
        }}
        kind={quick ?? "credit"}
        customers={ledger.customers}
        onSubmit={(customerId, value) => {
          if (!quick) return;
          ledger.addEntry(customerId, { ...value, kind: quick });
          const name = ledger.customers.find((customer) => customer.id === customerId)?.name ?? "العميل";
          setNotice(quick === "credit" ? `اتسجل صنف آجل على ${name}.` : `اتسجل سداد على ${name}.`);
        }}
      />

      <Modal
        open={toolsOpen}
        onOpenChange={setToolsOpen}
        title={toolStep === "menu" ? "أدوات الدفتر" : toolStep === "import" ? "استيراد نسخة" : toolStep === "clear" ? "مسح التجريبي" : "تصفير الدفتر"}
        description={
          toolStep === "menu"
            ? "البيانات على جهازك. النسخة الاحتياطية ملف JSON تقدر ترجّعه في أي وقت."
            : undefined
        }
      >
        {toolStep === "menu" ? (
          <div className="flex flex-col gap-2">
            <Button
              variant="secondary"
              disabled={!ledger.snapshot}
              onClick={() => {
                if (!ledger.snapshot) return;
                downloadSnapshot(ledger.snapshot);
                setNotice("اتحمّلت النسخة الاحتياطية.");
                setToolsOpen(false);
              }}
            >
              تصدير نسخة احتياطية
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setImportError("");
                setPendingImport(null);
                fileRef.current?.click();
              }}
            >
              استيراد نسخة احتياطية
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void onImportFile(file);
              }}
            />
            {ledger.hasSample ? (
              <Button variant="secondary" onClick={() => setToolStep("clear")}>
                مسح البيانات التجريبية
              </Button>
            ) : null}
            <Button variant="danger" onClick={() => setToolStep("reset")}>
              تصفير الدفتر
            </Button>
          </div>
        ) : null}

        {toolStep === "import" ? (
          <div className="flex flex-col gap-3">
            {importError ? (
              <p role="alert" className="text-sm font-semibold text-danger">
                {importError}
              </p>
            ) : null}
            {pendingImport ? (
              <>
                <p className="text-sm">
                  الملف فيه {pendingImport.customers.length} عميل. الاستيراد هيستبدل الدفتر الحالي على الجهاز ده.
                </p>
                <Button
                  onClick={() => {
                    ledger.importSnapshot(pendingImport);
                    setToolsOpen(false);
                    setNotice("تم استيراد النسخة الاحتياطية.");
                  }}
                >
                  استبدال الدفتر
                </Button>
              </>
            ) : (
              <p className="text-sm text-muted">اختار ملف JSON اتصدر من دفتر الآجل.</p>
            )}
            <Button variant="ghost" onClick={() => setToolStep("menu")}>
              رجوع
            </Button>
          </div>
        ) : null}

        {toolStep === "clear" ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm">هيتمسح العملاء التجريبيين بس. أي عميل أنت ضفته هيفضل.</p>
            <Button
              variant="danger"
              onClick={() => {
                ledger.clearSample();
                setToolsOpen(false);
                setNotice("اتمسحت البيانات التجريبية.");
              }}
            >
              مسح التجريبي
            </Button>
            <Button variant="ghost" onClick={() => setToolStep("menu")}>
              إلغاء
            </Button>
          </div>
        ) : null}

        {toolStep === "reset" ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm">هيتمسح كل العملاء وكل الحركات من الجهاز ده. متقدرش ترجعها غير من نسخة احتياطية.</p>
            <Button
              variant="danger"
              onClick={() => {
                ledger.resetAll();
                setToolsOpen(false);
                setNotice("الدفتر فاضي دلوقتي.");
              }}
            >
              مسح الكل
            </Button>
            <Button variant="ghost" onClick={() => setToolStep("menu")}>
              إلغاء
            </Button>
          </div>
        ) : null}
      </Modal>
    </main>
  );
}
