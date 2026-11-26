"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { ROLES, type Role } from "@/lib/data";

interface State {
  group: string;
  setGroup: (g: string) => void;
  /** The roles in the chosen location. */
  matching: readonly Role[];
}

const Context = createContext<State | null>(null);

/** One location choice drives both the departure board and the list of roles. */
export function RoleFilterProvider({ children }: { children: ReactNode }) {
  const [group, setGroup] = useState("all");
  const value = useMemo(() => ({ group, setGroup, matching: group === "all" ? ROLES : ROLES.filter((r) => r.group === group) }), [group]);
  return <Context value={value}>{children}</Context>;
}

export function useRoleFilter() {
  const state = useContext(Context);
  if (!state) throw new Error("useRoleFilter needs a RoleFilterProvider above it");
  return state;
}
