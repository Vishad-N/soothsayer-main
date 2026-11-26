"use client";

import { ROLES } from "@/lib/data";
import { useRoleFilter } from "./RoleFilter";

/* Ohio has an office but, for now, no openings */
const GROUPS = ["Michigan", "India", "UAE", "Offshore", "Ohio"];

export function LocationFilter() {
  const { group, setGroup } = useRoleFilter();
  const options: [string, string][] = [
    ["all", `All ${ROLES.length}`],
    ...GROUPS.map((g): [string, string] => [g, `${g} ${ROLES.filter((r) => r.group === g).length}`]),
  ];
  return (
    <div className="locs" role="group" aria-label="Filter by location">
      {options.map(([g, label]) => (
        <button key={g} type="button" aria-pressed={group === g} data-g={g} onClick={() => setGroup(g)}>{label}</button>
      ))}
    </div>
  );
}
