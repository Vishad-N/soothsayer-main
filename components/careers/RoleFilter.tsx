"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Role } from "@/lib/data";

interface State {
  roles: readonly Role[];
  group: string;
  setGroup: (g: string) => void;
  /** The roles in the chosen location. */
  matching: readonly Role[];
}

const Context = createContext<State | null>(null);

/** One location choice drives both the departure board and the list of roles. */
export function RoleFilterProvider({ roles, children }: { roles: readonly Role[]; children: ReactNode }) {
  const [group, setGroup] = useState("all");
  const value = useMemo(() => ({ roles, group, setGroup, matching: group === "all" ? roles : roles.filter((r) => r.group === group) }), [roles, group]);
  return <Context value={value}>{children}</Context>;
}

export function useRoleFilter() {
  const state = useContext(Context);
  if (!state) throw new Error("useRoleFilter needs a RoleFilterProvider above it");
  return state;
}
