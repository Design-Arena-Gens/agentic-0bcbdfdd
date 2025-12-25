"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState
} from "react";

import { calculateMetrics } from "@/lib/metrics";
import { mockAutomations, mockClients, mockInvoices } from "@/lib/mockData";
import type {
  BillingContextValue,
  BillingState,
  Client,
  Invoice,
  InvoiceStatus
} from "@/lib/types";

type BillingAction =
  | { type: "HYDRATE"; payload: BillingState }
  | { type: "ADD_INVOICE"; payload: Invoice }
  | { type: "UPDATE_INVOICE"; payload: Invoice }
  | { type: "MARK_INVOICE_STATUS"; payload: { id: string; status: InvoiceStatus } }
  | { type: "ADD_CLIENT"; payload: Client }
  | { type: "UPDATE_CLIENT"; payload: Client };

const STORAGE_KEY = "smart-billing-state";

const initialState: BillingState = {
  invoices: mockInvoices,
  clients: mockClients,
  automations: mockAutomations
};

function billingReducer(state: BillingState, action: BillingAction): BillingState {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "ADD_INVOICE":
      return {
        ...state,
        invoices: [action.payload, ...state.invoices]
      };
    case "UPDATE_INVOICE":
      return {
        ...state,
        invoices: state.invoices.map((invoice) =>
          invoice.id === action.payload.id ? action.payload : invoice
        )
      };
    case "MARK_INVOICE_STATUS":
      return {
        ...state,
        invoices: state.invoices.map((invoice) =>
          invoice.id === action.payload.id
            ? {
                ...invoice,
                status: action.payload.status,
                updatedAt: new Date().toISOString()
              }
            : invoice
        )
      };
    case "ADD_CLIENT":
      return {
        ...state,
        clients: [action.payload, ...state.clients]
      };
    case "UPDATE_CLIENT":
      return {
        ...state,
        clients: state.clients.map((client) =>
          client.id === action.payload.id ? action.payload : client
        )
      };
    default:
      return state;
  }
}

const BillingContext = createContext<BillingContextValue | null>(null);

export function BillingProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(billingReducer, initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setHydrated(true);
      return;
    }
    try {
      const parsed: BillingState = JSON.parse(raw);
      dispatch({ type: "HYDRATE", payload: parsed });
    } catch (error) {
      console.error("Failed to parse billing state from storage", error);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const value = useMemo<BillingContextValue>(() => {
    const metrics = calculateMetrics(state.invoices);

    return {
      ...state,
      metrics,
      addInvoice: (invoice) => dispatch({ type: "ADD_INVOICE", payload: invoice }),
      updateInvoice: (invoice) => dispatch({ type: "UPDATE_INVOICE", payload: invoice }),
      markInvoiceStatus: (id, status) =>
        dispatch({ type: "MARK_INVOICE_STATUS", payload: { id, status } }),
      addClient: (client) => dispatch({ type: "ADD_CLIENT", payload: client }),
      updateClient: (client) => dispatch({ type: "UPDATE_CLIENT", payload: client }),
      getClientById: (id) => state.clients.find((client) => client.id === id)
    };
  }, [state]);

  return (
    <BillingContext.Provider value={value}>
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 blur-[140px] opacity-60">
          <div className="mx-auto max-w-5xl bg-gradient-to-b from-accent/20 via-transparent to-transparent" />
        </div>
        {children}
      </div>
    </BillingContext.Provider>
  );
}

export function useBilling(): BillingContextValue {
  const context = useContext(BillingContext);
  if (!context) {
    throw new Error("useBilling must be used within BillingProvider");
  }
  return context;
}
