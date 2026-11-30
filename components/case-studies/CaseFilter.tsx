"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { CaseStudy, IndustryKey } from "@/lib/data";

export type Filter = IndustryKey | "all";

export const FILTER_KEYS: IndustryKey[] = ["mfg", "ins", "retail", "energy", "health", "cross"];

export const SHORT: Record<IndustryKey, string> = {
  mfg: "Manufacturing", retail: "Supply chain and retail", ins: "Insurance",
  energy: "Energy", health: "Healthcare", cross: "Cross-industry",
};

interface State {
  cases: readonly CaseStudy[];
  filter: Filter;
  setFilter: (f: Filter) => void;
  query: string;
  setQuery: (q: string) => void;
}

const Context = createContext<State | null>(null);

/** The industry filter is shared by the dot field and the library; the search text belongs to the library. */
export function CaseFilterProvider({ cases, children }: { cases: readonly CaseStudy[]; children: ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const value = useMemo(() => ({ cases, filter, setFilter, query, setQuery }), [cases, filter, query]);
  return <Context value={value}>{children}</Context>;
}

export function useCaseFilter() {
  const state = useContext(Context);
  if (!state) throw new Error("useCaseFilter needs a CaseFilterProvider above it");
  return state;
}
