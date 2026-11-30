/** Saves a private copy of every page that has to be rebuilt, so the work does not depend on the old site staying up. */
import { getPage, readCsv } from "./lib/source.ts";

const rows = readCsv().filter((r) => r.action === "build");
const allowed = new Set(rows.map((r) => r.path));
const refresh = process.argv.includes("--refresh");
let ok = 0;
for (const row of rows) {
  try {
    const page = await getPage(row.path, allowed, refresh);
    if (page.status === 200) ok++;
    else console.log(`${page.status} ${row.path}`);
  } catch (error) {
    console.log(`FAILED ${row.path}: ${(error as Error).message}`);
  }
}
console.log(`Saved ${ok} of ${rows.length} pages to migration/snapshot/`);
