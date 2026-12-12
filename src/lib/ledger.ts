import { z } from "zod";

export type EntryKind = "credit" | "payment";

export type LedgerEntry = {
  id: string;
  kind: EntryKind;
  item: string;
  amount: number;
  createdAt: string;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  createdAt: string;
  sample?: boolean;
  entries: LedgerEntry[];
};

export type Snapshot = {
  version: 1;
  updatedAt: string;
  customers: Customer[];
};

export type Totals = {
  credit: number;
  paid: number;
  remaining: number;
};

const LS_KEY = "daftar-al-agel.v1";
const DB_NAME = "daftar-al-agel";
const DB_STORE = "snapshots";
const DB_KEY = "state";

const entrySchema = z.object({
  id: z.string().min(1),
  kind: z.enum(["credit", "payment"]),
  item: z.string().min(1),
  amount: z.number().finite().positive().max(10_000_000),
  createdAt: z.string().min(1),
});

const customerSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  phone: z.string(),
  createdAt: z.string().min(1),
  sample: z.boolean().optional(),
  entries: z.array(entrySchema),
});

const snapshotSchema = z.object({
  version: z.literal(1),
  updatedAt: z.string().min(1),
  customers: z.array(customerSchema),
});

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function uid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(16).slice(2)}`;
}

export function parseAmount(raw: string): number | null {
  let text = raw.trim();
  if (!text) return null;
  text = text.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  text = text.replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
  text = text.replace(/\s/g, "");
  if (text.includes(",") && !text.includes(".")) text = text.replace(",", ".");
  text = text.replace(/,/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return null;
  const value = Number(text);
  if (!Number.isFinite(value) || value <= 0 || value > 10_000_000) return null;
  return roundMoney(value);
}

export function formatMoney(value: number): string {
  const normalized = Math.abs(value) < 0.001 ? 0 : roundMoney(value);
  const abs = Math.abs(normalized);
  const formatted = new Intl.NumberFormat("ar-EG", {
    numberingSystem: "latn",
    minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(abs);
  const sign = normalized < 0 ? "−" : "";
  return `${sign}${formatted} ج.م`;
}

export function formatStamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("ar-EG", {
    numberingSystem: "latn",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatWhen(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const now = new Date();
  const time = new Intl.DateTimeFormat("ar-EG", {
    numberingSystem: "latn",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
  if (date.toDateString() === now.toDateString()) return `اليوم ${time}`;
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return `أمس ${time}`;
  const day = new Intl.DateTimeFormat("ar-EG", {
    numberingSystem: "latn",
    day: "numeric",
    month: "short",
  }).format(date);
  return `${day}، ${time}`;
}

export function customerTotals(customer: Customer): Totals {
  let credit = 0;
  let paid = 0;
  for (const entry of customer.entries) {
    if (entry.kind === "credit") credit += entry.amount;
    else paid += entry.amount;
  }
  credit = roundMoney(credit);
  paid = roundMoney(paid);
  return { credit, paid, remaining: roundMoney(credit - paid) };
}

export function storeTotals(customers: Customer[]): Totals & { active: number } {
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
    active,
  };
}

export function sortedEntries(customer: Customer): LedgerEntry[] {
  return [...customer.entries].sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
}

export function lastEntry(customer: Customer): LedgerEntry | null {
  const entries = sortedEntries(customer);
  return entries.length ? entries[entries.length - 1]! : null;
}

export function balanceLabel(remaining: number): string {
  if (remaining > 0) return "عليه آجل";
  if (remaining < 0) return "له رصيد";
  return "خالص";
}

function stamp(daysAgo: number, hour: number, minute: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

function entry(
  id: string,
  kind: EntryKind,
  item: string,
  amount: number,
  daysAgo: number,
  hour: number,
  minute: number,
): LedgerEntry {
  return { id, kind, item, amount, createdAt: stamp(daysAgo, hour, minute) };
}

export function createSampleSnapshot(): Snapshot {
  const customers: Customer[] = [
    {
      id: "cust-sara",
      name: "سارة إبراهيم",
      phone: "01555666777",
      createdAt: stamp(6, 11, 5),
      sample: true,
      entries: [
        entry("sara-1", "credit", "زيت عباد الشمس 2 لتر", 210, 4, 18, 10),
        entry("sara-2", "credit", "أرز 10 كيلو", 340, 2, 13, 40),
        entry("sara-3", "credit", "سكر 5 كيلو", 165, 0, 9, 15),
      ],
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
        entry("ahmed-4", "payment", "سداد نقدي", 200, 1, 12, 30),
      ],
    },
    {
      id: "cust-nourhan",
      name: "نورهان سمير",
      phone: "01112223334",
      createdAt: stamp(8, 16, 12),
      sample: true,
      entries: [
        entry("nour-1", "credit", "صابون غسيل", 85, 1, 16, 45),
        entry("nour-2", "credit", "مناديل 3 علب", 30, 1, 16, 46),
      ],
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
        entry("fatma-3", "payment", "دفعة من الحساب", 100, 3, 20, 5),
      ],
    },
    {
      id: "cust-khaled",
      name: "خالد يوسف",
      phone: "01099887766",
      createdAt: stamp(2, 8, 15),
      sample: true,
      entries: [
        entry("khaled-1", "credit", "خبز بلدي", 15, 2, 8, 20),
        entry("khaled-2", "payment", "سداد زيادة", 50, 2, 8, 25),
      ],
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
        entry("moh-4", "payment", "سداد كامل", 206, 6, 18, 40),
      ],
    },
  ];

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    customers,
  };
}

export function parseSnapshot(data: unknown): Snapshot | null {
  const parsed = snapshotSchema.safeParse(data);
  if (!parsed.success) return null;
  const ids = new Set<string>();
  for (const customer of parsed.data.customers) {
    if (ids.has(customer.id)) return null;
    ids.add(customer.id);
    const entryIds = new Set<string>();
    for (const item of customer.entries) {
      if (entryIds.has(item.id)) return null;
      entryIds.add(item.id);
    }
  }
  return parsed.data;
}

export function parseSnapshotJson(text: string): { ok: true; snapshot: Snapshot } | { ok: false; message: string } {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, message: "الملف مش JSON صحيح." };
  }
  const snapshot = parseSnapshot(data);
  if (!snapshot) {
    return { ok: false, message: "الملف مش نسخة احتياطية من دفتر الآجل." };
  }
  return { ok: true, snapshot };
}

export function readLocalSnapshot(): Snapshot | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return parseSnapshot(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeLocal(snapshot: Snapshot): void {
  localStorage.setItem(LS_KEY, JSON.stringify(snapshot));
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("indexedDB"));
  });
}

async function readIdb(): Promise<Snapshot | null> {
  if (typeof indexedDB === "undefined") return null;
  const db = await openDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const request = tx.objectStore(DB_STORE).get(DB_KEY);
      request.onsuccess = () => resolve(parseSnapshot(request.result));
      request.onerror = () => reject(request.error ?? new Error("idb get"));
    });
  } finally {
    db.close();
  }
}

async function writeIdb(snapshot: Snapshot): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  const db = await openDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put(snapshot, DB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("idb put"));
    });
  } finally {
    db.close();
  }
}

function pickNewer(a: Snapshot | null, b: Snapshot | null): Snapshot | null {
  if (!a) return b;
  if (!b) return a;
  return a.updatedAt >= b.updatedAt ? a : b;
}

export async function loadSnapshot(): Promise<Snapshot | null> {
  const local = readLocalSnapshot();
  let remote: Snapshot | null = null;
  try {
    remote = await readIdb();
  } catch {
    remote = null;
  }
  const best = pickNewer(local, remote);
  if (!best) return null;
  try {
    if (!local || local.updatedAt < best.updatedAt) writeLocal(best);
  } catch {
    /* storage may be blocked; IndexedDB still holds the copy */
  }
  if (!remote || remote.updatedAt < best.updatedAt) {
    try {
      await writeIdb(best);
    } catch {
      /* local copy remains the fallback */
    }
  }
  return best;
}

export async function saveSnapshot(snapshot: Snapshot): Promise<void> {
  try {
    writeLocal(snapshot);
  } catch {
    /* keep going to IndexedDB */
  }
  try {
    await writeIdb(snapshot);
  } catch {
    /* localStorage already has the latest when it succeeded */
  }
}

export function downloadSnapshot(snapshot: Snapshot): void {
  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const day = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `daftar-al-agel-${day}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function digitsOnly(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/\D/g, "");
}

export function matchesQuery(customer: Customer, query: string): boolean {
  const text = query.trim();
  if (!text) return true;
  if (customer.name.toLocaleLowerCase("ar").includes(text.toLocaleLowerCase("ar"))) return true;
  const queryDigits = digitsOnly(text);
  if (queryDigits && digitsOnly(customer.phone).includes(queryDigits)) return true;
  return false;
}
