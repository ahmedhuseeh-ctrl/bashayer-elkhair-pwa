import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Pencil } from "lucide-react";
import {
  balanceLabel,
  customerTotals,
  formatStamp,
  sortedEntries,
  type LedgerEntry,
} from "@/lib/ledger";
import { useLedger } from "@/components/ledger-context";
import { CustomerFormDialog, EntryFormDialog } from "@/components/ledger-dialogs";
import { Button, cn, Modal, Money } from "@/components/ui";

export function CustomerScreen({ customerId }: { customerId: string }) {
  const ledger = useLedger();
  const navigate = useNavigate();
  const customer = ledger.customers.find((item) => item.id === customerId) ?? null;
  const [creditOpen, setCreditOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [editCustomer, setEditCustomer] = useState(false);
  const [editing, setEditing] = useState<LedgerEntry | null>(null);
  const [pendingDelete, setPendingDelete] = useState<LedgerEntry | null>(null);
  const [removed, setRemoved] = useState(false);
  const [deleteAccount, setDeleteAccount] = useState(false);

  useEffect(() => {
    if (!customer) return;
    const previous = document.title;
    document.title = `${customer.name} · دفتر الآجل`;
    return () => {
      document.title = previous;
    };
  }, [customer]);

  if (removed) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md items-center justify-center px-6 text-center">
        <p className="font-bold">جاري الرجوع للقائمة</p>
      </main>
    );
  }

  if (!ledger.ready) {
    return (
      <main className="mx-auto min-h-dvh max-w-3xl px-4 py-6">
        <div className="h-12 w-40 animate-pulse rounded-2xl bg-line" />
        <div className="mt-4 h-36 animate-pulse rounded-3xl bg-line" />
      </main>
    );
  }

  if (!customer) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-xl font-extrabold">العميل مش موجود</h1>
        <p className="text-sm text-muted">ممكن يكون اتمسح من الدفتر.</p>
        <Link
          to="/"
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-5 font-semibold text-primary-fg"
        >
          رجوع للقائمة
        </Link>
      </main>
    );
  }

  const totals = customerTotals(customer);
  const entries = sortedEntries(customer);

  return (
    <main className="mx-auto min-h-dvh w-full max-w-3xl px-4 pb-10">
      <header className="sticky top-0 z-20 -mx-4 border-b border-border bg-bg/95 px-4 py-3 backdrop-blur">
        <div className="grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2">
          <Link
            to="/"
            aria-label="رجوع إلى القائمة"
            className="inline-flex size-11 items-center justify-center rounded-2xl border border-border bg-surface"
          >
            <ArrowRight className="size-5" />
          </Link>
          <div className="min-w-0 text-center">
            <h1 className="truncate text-xl font-extrabold">{customer.name}</h1>
            {customer.phone ? (
              <a dir="ltr" href={`tel:${customer.phone}`} className="text-sm font-semibold text-primary">
                {customer.phone}
              </a>
            ) : (
              <p className="text-sm text-muted">بدون هاتف</p>
            )}
          </div>
          <button
            type="button"
            aria-label="تعديل بيانات العميل"
            onClick={() => setEditCustomer(true)}
            className="inline-flex size-11 items-center justify-center rounded-2xl border border-border bg-surface"
          >
            <Pencil className="size-4" />
          </button>
        </div>
        <div className="mt-3 rounded-2xl bg-primary px-4 py-3 text-primary-fg">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-primary-fg/85">المتبقي كام / إجمالي اللي عليه</p>
              <p className="mt-1 text-3xl font-extrabold">
                <Money value={totals.remaining} />
              </p>
            </div>
            <span className="rounded-full bg-primary-fg/15 px-3 py-1 text-sm font-bold">{balanceLabel(totals.remaining)}</span>
          </div>
        </div>
      </header>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <Button className="h-auto min-h-12 px-3 py-2 text-center leading-tight" onClick={() => setCreditOpen(true)}>
          + إضافة صنف / سجل آجل
        </Button>
        <Button
          variant="secondary"
          className="h-auto min-h-12 px-3 py-2 text-center leading-tight"
          onClick={() => setPaymentOpen(true)}
        >
          تسجيل سداد / دفعة
        </Button>
      </div>

      <h2 className="mt-6 mb-3 text-lg font-extrabold">سجل الحساب</h2>
      {entries.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border bg-surface px-4 py-8 text-center text-sm text-muted">
          لسه مفيش حركة. أضف صنف آجل أو سجّل سداد، والتاريخ والساعة هيتسجلوا لوحدهم.
        </p>
      ) : (
        <ol className="flex flex-col gap-3">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className={cn(
                "rounded-2xl border p-4 shadow-sm",
                entry.kind === "credit" ? "border-border bg-surface" : "border-primary bg-primary-soft",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-muted">م {index + 1}</span>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-extrabold",
                    entry.kind === "credit" ? "bg-accent-soft text-accent" : "bg-primary text-primary-fg",
                  )}
                >
                  {entry.kind === "credit" ? "آجل" : "سداد"}
                </span>
              </div>
              <dl className="mt-3 grid gap-2 text-sm">
                <Row label="الحاجة / الصنف" value={entry.item} />
                <Row
                  label="السعر (آجل)"
                  value={entry.kind === "credit" ? <Money value={entry.amount} className="font-extrabold" /> : "—"}
                />
                <Row
                  label="سداد (دفع كام)"
                  value={entry.kind === "payment" ? <Money value={entry.amount} className="font-extrabold text-primary" /> : "—"}
                />
                <Row label="التاريخ والساعة" value={formatStamp(entry.createdAt)} />
              </dl>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" onClick={() => setEditing(entry)}>
                  تعديل
                </Button>
                <Button variant="danger" size="sm" onClick={() => setPendingDelete(entry)}>
                  حذف
                </Button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        <SummaryCard label="مجموع المسحوبات" value={totals.credit} />
        <SummaryCard label="إجمالي السداد (دفع كام)" value={totals.paid} />
        <SummaryCard label="المتبقي كام / إجمالي اللي عليه" value={totals.remaining} emphasis />
      </section>

      <div className="mt-6">
        <Button variant="ghost" className="w-full text-danger" onClick={() => setDeleteAccount(true)}>
          حذف العميل وكل حركاته
        </Button>
      </div>

      <CustomerFormDialog
        open={editCustomer}
        onOpenChange={setEditCustomer}
        title="تعديل بيانات العميل"
        initial={{ name: customer.name, phone: customer.phone }}
        onSubmit={(value) => ledger.updateCustomer(customer.id, value)}
      />
      <EntryFormDialog
        open={creditOpen}
        onOpenChange={setCreditOpen}
        mode="credit"
        onSubmit={(value) => ledger.addEntry(customer.id, { ...value, kind: "credit" })}
      />
      <EntryFormDialog
        open={paymentOpen}
        onOpenChange={setPaymentOpen}
        mode="payment"
        onSubmit={(value) => ledger.addEntry(customer.id, { ...value, kind: "payment" })}
      />
      <EntryFormDialog
        open={editing !== null}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
        mode="edit"
        initial={
          editing
            ? {
                item: editing.item,
                amount: String(editing.amount),
                kind: editing.kind,
                createdAtLabel: formatStamp(editing.createdAt),
              }
            : undefined
        }
        onSubmit={(value) => {
          if (!editing) return;
          ledger.updateEntry(customer.id, editing.id, value);
        }}
      />

      <Modal
        open={pendingDelete !== null}
        onOpenChange={(open) => {
          if (!open) setPendingDelete(null);
        }}
        title="حذف الحركة؟"
        description="هيتمسح السطر ويتعيد حساب المسحوبات والسداد والمتبقي."
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm">
            {pendingDelete ? `${pendingDelete.item} — ${formatStamp(pendingDelete.createdAt)}` : ""}
          </p>
          <Button
            variant="danger"
            onClick={() => {
              if (!pendingDelete) return;
              ledger.deleteEntry(customer.id, pendingDelete.id);
              setPendingDelete(null);
            }}
          >
            حذف
          </Button>
          <Button variant="ghost" onClick={() => setPendingDelete(null)}>
            إلغاء
          </Button>
        </div>
      </Modal>

      <Modal
        open={deleteAccount}
        onOpenChange={setDeleteAccount}
        title="حذف العميل؟"
        description="هيتمسح الحساب وكل الأصناف والدفعات، والمتبقي الكلي هيتحدّث."
      >
        <div className="flex flex-col gap-3">
          <Button
            variant="danger"
            onClick={() => {
              setRemoved(true);
              ledger.deleteCustomer(customer.id);
              void navigate({ to: "/" });
            }}
          >
            حذف {customer.name}
          </Button>
          <Button variant="ghost" onClick={() => setDeleteAccount(false)}>
            إلغاء
          </Button>
        </div>
      </Modal>
    </main>
  );
}

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="text-muted">{label}</dt>
      <dd className="text-end font-semibold">{value}</dd>
    </div>
  );
}

function SummaryCard({ label, value, emphasis = false }: { label: string; value: number; emphasis?: boolean }) {
  return (
    <article
      className={cn(
        "rounded-2xl border px-4 py-4",
        emphasis ? "border-primary bg-primary text-primary-fg" : "border-border bg-surface",
      )}
    >
      <p className={cn("text-sm font-semibold leading-snug", emphasis ? "text-primary-fg/85" : "text-muted")}>{label}</p>
      <p className="mt-2 text-2xl font-extrabold">
        <Money value={value} />
      </p>
    </article>
  );
}
