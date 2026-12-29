"use client";

import { useCallback, useEffect, useState } from "react";
import {
  INITIAL_DEMO_MENU,
  INITIAL_DEMO_TRANSACTIONS,
  type DemoMenuItem,
  type DemoOrderItem,
  type DemoTransaction,
} from "@/data/demoSeed";

const STORAGE_KEY = "stratalabs_sandbox_v1";
const CHANNEL_NAME = "stratalabs_sandbox_sync";

export interface SandboxState {
  menu: DemoMenuItem[];
  transactions: DemoTransaction[];
  nextOrderNum: number;
}

function getDefaultState(): SandboxState {
  return {
    menu: INITIAL_DEMO_MENU,
    transactions: INITIAL_DEMO_TRANSACTIONS,
    nextOrderNum: 109,
  };
}

function readStoredState(): SandboxState {
  if (typeof window === "undefined") return getDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<SandboxState>;
    if (!Array.isArray(parsed.menu) || !Array.isArray(parsed.transactions)) {
      return getDefaultState();
    }
    return {
      menu: parsed.menu,
      transactions: parsed.transactions,
      nextOrderNum:
        typeof parsed.nextOrderNum === "number" ? parsed.nextOrderNum : 109,
    };
  } catch {
    return getDefaultState();
  }
}

function writeStoredState(next: SandboxState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: "SYNC", payload: next });
      ch.close();
    }
  } catch {
    // ignore quota errors in private browsing
  }
}

export function formatIDR(amount: number) {
  const sign = amount < 0 ? "-" : "";
  return `${sign}Rp ${Math.abs(Math.round(amount)).toLocaleString("id-ID")}`;
}

export function useSandboxStore() {
  const [state, setState] = useState<SandboxState>(getDefaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStoredState());
    setHydrated(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setState(readStoredState());
      }
    };
    window.addEventListener("storage", onStorage);

    let channel: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = (event) => {
        if (event.data?.type === "SYNC" && event.data.payload) {
          setState(event.data.payload as SandboxState);
        }
      };
    }

    return () => {
      window.removeEventListener("storage", onStorage);
      channel?.close();
    };
  }, []);

  const commit = useCallback((updater: (prev: SandboxState) => SandboxState) => {
    setState((prev) => {
      const next = updater(prev);
      writeStoredState(next);
      return next;
    });
  }, []);

  const createOrder = useCallback(
    (input: {
      customerName: string;
      channel: DemoTransaction["channel"];
      tableOrNote?: string;
      status: DemoTransaction["status"];
      items: DemoOrderItem[];
      discount: number;
      voucherCode?: string;
      paymentMethod: DemoTransaction["paymentMethod"];
    }) => {
      let createdId = "";
      commit((prev) => {
        const subtotal = input.items.reduce(
          (sum, it) => sum + it.unitPrice * it.qty,
          0
        );
        const totalHpp = input.items.reduce(
          (sum, it) => sum + it.unitHpp * it.qty,
          0
        );
        const safeDiscount = Math.min(Math.max(0, input.discount), subtotal);
        const netRevenue = subtotal - safeDiscount;
        const pb1Tax = Math.round(netRevenue * 0.1);
        const netProfit = netRevenue - totalHpp;

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        createdId = `SC-${prev.nextOrderNum}`;

        const tx: DemoTransaction = {
          id: createdId,
          createdAt: `Baru saja, ${hh}:${mm}`,
          customerName: input.customerName.trim() || "Pelanggan Simulasi",
          channel: input.channel,
          tableOrNote: input.tableOrNote,
          status: input.status,
          items: input.items,
          subtotal,
          discount: safeDiscount,
          voucherCode: input.voucherCode,
          pb1Tax,
          netRevenue,
          totalHpp,
          netProfit,
          paymentMethod: input.paymentMethod,
        };

        return {
          ...prev,
          transactions: [tx, ...prev.transactions],
          nextOrderNum: prev.nextOrderNum + 1,
        };
      });
      return createdId;
    },
    [commit]
  );

  const completeOnlineOrder = useCallback(
    (txId: string) => {
      commit((prev) => ({
        ...prev,
        transactions: prev.transactions.map((t) =>
          t.id === txId ? { ...t, status: "Lunas" } : t
        ),
      }));
    },
    [commit]
  );

  const deleteTransaction = useCallback(
    (txId: string) => {
      commit((prev) => ({
        ...prev,
        transactions: prev.transactions.filter((t) => t.id !== txId),
      }));
    },
    [commit]
  );

  const toggleMenuAvailability = useCallback(
    (menuId: string) => {
      commit((prev) => ({
        ...prev,
        menu: prev.menu.map((m) =>
          m.id === menuId ? { ...m, available: !m.available } : m
        ),
      }));
    },
    [commit]
  );

  const updateMenuPricing = useCallback(
    (menuId: string, price: number, hpp: number) => {
      commit((prev) => ({
        ...prev,
        menu: prev.menu.map((m) =>
          m.id === menuId
            ? { ...m, price: Math.max(0, price), hpp: Math.max(0, hpp) }
            : m
        ),
      }));
    },
    [commit]
  );

  const resetSandbox = useCallback(() => {
    const fresh = getDefaultState();
    setState(fresh);
    writeStoredState(fresh);
  }, []);

  return {
    ...state,
    hydrated,
    createOrder,
    completeOnlineOrder,
    deleteTransaction,
    toggleMenuAvailability,
    updateMenuPricing,
    resetSandbox,
  };
}
