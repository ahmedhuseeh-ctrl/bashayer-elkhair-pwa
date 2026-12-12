import { useEffect, useState, type FormEvent } from "react";
import { digitsOnly, matchesQuery, parseAmount, type Customer, type EntryKind } from "@/lib/ledger";
import { Button, Modal, TextField } from "@/components/ui";

export function CustomerFormDialog({
  open,
  onOpenChange,
  title,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  initial?: { name: string; phone: string };
  onSubmit: (value: { name: string; phone: string }) => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setName(initial?.name ?? "");
    setPhone(initial?.phone ?? "");
    setError("");
  }, [open, initial]);

  function handleSubmit(event: FormEvent) {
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
    onSubmit({ name: nextName, phone: nextPhone });
    onOpenChange(false);
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange} title={title} description="الاسم يظهر في قائمة العملاء، والهاتف للبحث السريع.">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <TextField label="اسم العميل" value={name} onChange={(event) => setName(event.target.value)} maxLength={60} required />
        <TextField
          label="رقم الهاتف"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          inputMode="tel"
          dir="ltr"
          maxLength={20}
          hint="اختياري"
        />
        {error ? (
          <p role="alert" className="text-sm font-semibold text-danger">
            {error}
          </p>
        ) : null}
        <Button type="submit">حفظ العميل</Button>
      </form>
    </Modal>
  );
}

export function EntryFormDialog({
  open,
  onOpenChange,
  mode,
  initial,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "credit" | "payment" | "edit";
  initial?: { item: string; amount: string; kind: EntryKind; createdAtLabel?: string };
  onSubmit: (value: { item: string; amount: number }) => void;
}) {
  const kind: EntryKind = mode === "edit" ? (initial?.kind ?? "credit") : mode;
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setItem(initial?.item ?? "");
    setAmount(initial?.amount ?? "");
    setError("");
  }, [open, initial]);

  const title = mode === "credit" ? "إضافة صنف / سجل آجل" : mode === "payment" ? "تسجيل سداد / دفعة" : "تعديل الحركة";
  const description =
    mode === "edit"
      ? `التاريخ والساعة اتسجلوا لحظة الإضافة ومش هيتغيروا${initial?.createdAtLabel ? `: ${initial.createdAtLabel}` : "."}`
      : "التاريخ والساعة بيتسجلوا تلقائيًا من ساعة الجهاز لحظة الحفظ.";

  function handleSubmit(event: FormEvent) {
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
    onSubmit({ item: name, amount: parsed });
    onOpenChange(false);
  }

  return (
    <Modal open={open} onOpenChange={onOpenChange} title={title} description={description}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <p className="text-sm font-semibold text-primary">{kind === "credit" ? "حركة آجل" : "حركة سداد"}</p>
        <TextField
          label={kind === "credit" ? "الحاجة / الصنف" : "البيان"}
          value={item}
          onChange={(event) => setItem(event.target.value)}
          maxLength={80}
          placeholder={kind === "payment" ? "سداد" : "مثال: أرز 5 كيلو"}
        />
        <TextField
          label={kind === "credit" ? "السعر (آجل)" : "سداد (دفع كام)"}
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          inputMode="decimal"
          dir="ltr"
          placeholder="0"
        />
        {error ? (
          <p role="alert" className="text-sm font-semibold text-danger">
            {error}
          </p>
        ) : null}
        <Button type="submit">{mode === "edit" ? "حفظ التعديل" : "تسجيل"}</Button>
      </form>
    </Modal>
  );
}

export function QuickEntryDialog({
  open,
  onOpenChange,
  kind,
  customers,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kind: EntryKind;
  customers: Customer[];
  onSubmit: (customerId: string, value: { item: string; amount: number }) => void;
}) {
  const [query, setQuery] = useState("");
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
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

  function handleSubmit(event: FormEvent) {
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
    onSubmit(selected.id, { item: name, amount: parsed });
    onOpenChange(false);
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description="اختار العميل، والمبلغ هيتسجل بتاريخ وساعة دلوقتي."
    >
      {selected ? (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-primary-soft px-4 py-3">
            <div>
              <p className="text-sm text-muted">العميل</p>
              <p className="font-bold">{selected.name}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setCustomerId(null)}>
              تغيير
            </Button>
          </div>
          <TextField
            label={kind === "credit" ? "الحاجة / الصنف" : "البيان"}
            value={item}
            onChange={(event) => setItem(event.target.value)}
            maxLength={80}
            placeholder={kind === "payment" ? "سداد" : "مثال: زيت 1 لتر"}
          />
          <TextField
            label={kind === "credit" ? "السعر (آجل)" : "سداد (دفع كام)"}
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            inputMode="decimal"
            dir="ltr"
            placeholder="0"
          />
          {error ? (
            <p role="alert" className="text-sm font-semibold text-danger">
              {error}
            </p>
          ) : null}
          <Button type="submit">تسجيل</Button>
        </form>
      ) : (
        <div className="flex flex-col gap-3">
          <TextField
            label="بحث عن عميل"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="الاسم أو الهاتف"
          />
          <ul className="flex max-h-72 flex-col gap-2 overflow-y-auto">
            {filtered.length === 0 ? (
              <li className="px-2 py-6 text-center text-sm text-muted">مفيش عميل بالاسم ده.</li>
            ) : (
              filtered.map((customer) => (
                <li key={customer.id}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border px-4 py-3 text-start hover:border-primary hover:bg-primary-soft"
                    onClick={() => {
                      setCustomerId(customer.id);
                      setError("");
                    }}
                  >
                    <span className="font-bold">{customer.name}</span>
                    {customer.phone ? (
                      <span dir="ltr" className="text-sm text-muted">
                        {customer.phone}
                      </span>
                    ) : null}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </Modal>
  );
}
