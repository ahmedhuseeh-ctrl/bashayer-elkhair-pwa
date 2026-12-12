import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  createSampleSnapshot,
  loadSnapshot,
  readLocalSnapshot,
  saveSnapshot,
  uid,
  type Customer,
  type EntryKind,
  type Snapshot,
} from "@/lib/ledger";

type LedgerApi = {
  ready: boolean;
  customers: Customer[];
  hasSample: boolean;
  snapshot: Snapshot | null;
  addCustomer: (input: { name: string; phone: string }) => Customer | null;
  updateCustomer: (id: string, input: { name: string; phone: string }) => void;
  deleteCustomer: (id: string) => void;
  addEntry: (customerId: string, input: { kind: EntryKind; item: string; amount: number }) => void;
  updateEntry: (customerId: string, entryId: string, input: { item: string; amount: number }) => void;
  deleteEntry: (customerId: string, entryId: string) => void;
  importSnapshot: (snapshot: Snapshot) => void;
  clearSample: () => void;
  resetAll: () => void;
};

const LedgerContext = createContext<LedgerApi | null>(null);

export function LedgerProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [ready, setReady] = useState(false);
  const snapshotRef = useRef<Snapshot | null>(null);
  snapshotRef.current = snapshot;

  useEffect(() => {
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
      void saveSnapshot(seeded);
    }
    loadSnapshot()
      .then((loaded) => {
        if (cancelled || !loaded) return;
        const current = snapshotRef.current;
        if (!current || loaded.updatedAt > current.updatedAt) {
          snapshotRef.current = loaded;
          setSnapshot(loaded);
          setReady(true);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const commit = useCallback((recipe: (prev: Snapshot) => Snapshot) => {
    const prev = snapshotRef.current;
    if (!prev) return null;
    const next: Snapshot = { ...recipe(prev), version: 1, updatedAt: new Date().toISOString() };
    snapshotRef.current = next;
    setSnapshot(next);
    void saveSnapshot(next);
    return next;
  }, []);

  const addCustomer = useCallback(
    (input: { name: string; phone: string }) => {
      const customer: Customer = {
        id: uid(),
        name: input.name.trim(),
        phone: input.phone.trim(),
        createdAt: new Date().toISOString(),
        entries: [],
      };
      const next = commit((prev) => ({ ...prev, customers: [customer, ...prev.customers] }));
      return next ? customer : null;
    },
    [commit],
  );

  const updateCustomer = useCallback(
    (id: string, input: { name: string; phone: string }) => {
      commit((prev) => ({
        ...prev,
        customers: prev.customers.map((customer) =>
          customer.id === id
            ? { ...customer, name: input.name.trim(), phone: input.phone.trim() }
            : customer,
        ),
      }));
    },
    [commit],
  );

  const deleteCustomer = useCallback(
    (id: string) => {
      commit((prev) => ({
        ...prev,
        customers: prev.customers.filter((customer) => customer.id !== id),
      }));
    },
    [commit],
  );

  const addEntry = useCallback(
    (customerId: string, input: { kind: EntryKind; item: string; amount: number }) => {
      const entry = {
        id: uid(),
        kind: input.kind,
        item: input.item.trim(),
        amount: input.amount,
        createdAt: new Date().toISOString(),
      };
      commit((prev) => ({
        ...prev,
        customers: prev.customers.map((customer) =>
          customer.id === customerId ? { ...customer, entries: [...customer.entries, entry] } : customer,
        ),
      }));
    },
    [commit],
  );

  const updateEntry = useCallback(
    (customerId: string, entryId: string, input: { item: string; amount: number }) => {
      commit((prev) => ({
        ...prev,
        customers: prev.customers.map((customer) =>
          customer.id === customerId
            ? {
                ...customer,
                entries: customer.entries.map((entry) =>
                  entry.id === entryId ? { ...entry, item: input.item.trim(), amount: input.amount } : entry,
                ),
              }
            : customer,
        ),
      }));
    },
    [commit],
  );

  const deleteEntry = useCallback(
    (customerId: string, entryId: string) => {
      commit((prev) => ({
        ...prev,
        customers: prev.customers.map((customer) =>
          customer.id === customerId
            ? { ...customer, entries: customer.entries.filter((entry) => entry.id !== entryId) }
            : customer,
        ),
      }));
    },
    [commit],
  );

  const importSnapshot = useCallback((incoming: Snapshot) => {
    const next: Snapshot = {
      version: 1,
      updatedAt: new Date().toISOString(),
      customers: incoming.customers,
    };
    snapshotRef.current = next;
    setSnapshot(next);
    void saveSnapshot(next);
  }, []);

  const clearSample = useCallback(() => {
    commit((prev) => ({ ...prev, customers: prev.customers.filter((customer) => !customer.sample) }));
  }, [commit]);

  const resetAll = useCallback(() => {
    commit((prev) => ({ ...prev, customers: [] }));
  }, [commit]);

  const value = useMemo<LedgerApi>(
    () => ({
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
      resetAll,
    }),
    [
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
      resetAll,
    ],
  );

  return <LedgerContext.Provider value={value}>{children}</LedgerContext.Provider>;
}

export function useLedger(): LedgerApi {
  const value = useContext(LedgerContext);
  if (!value) throw new Error("useLedger must be used inside LedgerProvider");
  return value;
}
