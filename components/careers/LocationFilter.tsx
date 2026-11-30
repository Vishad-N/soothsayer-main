"use client";

import { useRoleFilter } from "./RoleFilter";

/* an office without openings keeps its button, which says so */
const GROUPS = ["Michigan", "India", "UAE", "Offshore", "Ohio"];

export function LocationFilter() {
  const { roles, group, setGroup } = useRoleFilter();
  const options: [string, string][] = [
    ["all", `All ${roles.length}`],
    ...GROUPS.map((g): [string, string] => [g, `${g} ${roles.filter((r) => r.group === g).length}`]),
  ];
  return (
    <div className="locs" role="group" aria-label="Filter by location">
      {options.map(([g, label]) => (
        <button key={g} type="button" aria-pressed={group === g} data-g={g} onClick={() => setGroup(g)}>{label}</button>
      ))}
    </div>
  );
}
