"use client";

import { EMAIL, ROLES } from "@/lib/data";
import { useRoleFilter } from "./RoleFilter";

const apply = (role: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${role}`)}`;

export function RoleList() {
  const { matching } = useRoleFilter();
  return (
    <>
      <ul className="roles">
        {ROLES.map((r) => (
          <li key={`${r.title}-${r.city}-${r.experience}`} data-g={r.group} hidden={!matching.includes(r)}>
            <div><h3>{r.title}</h3><span>{r.city}</span><span>{r.experience}</span></div>
            <a className="btn" href={apply(r.title)} aria-label={`Apply for ${r.title} by email`}><span>Apply by email</span></a>
          </li>
        ))}
      </ul>
      <p className="none" hidden={matching.length > 0}>
        There are no openings in Ohio right now. Choose another location, or <a href={`mailto:${EMAIL}?subject=Ohio%20interest`}>send us your resume</a> for later.
      </p>
    </>
  );
}
