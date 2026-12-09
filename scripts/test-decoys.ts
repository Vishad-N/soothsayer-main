/**
 * Checks the decoys against a production build (run `npm run build` first). Starts the site and a local
 * stand-in for the alert webhook; nothing leaves this machine.
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { setTimeout as sleep } from "node:timers/promises";
import { DECOY_API, DECOY_KEY } from "../lib/decoys.ts";

const SITE = 3417;
const HOOK = 3418;
const base = `http://127.0.0.1:${SITE}`;

const alerts: string[] = [];
const hook = createServer((request, response) => {
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    alerts.push(JSON.parse(body).text);
    response.end("ok");
  });
}).listen(HOOK, "127.0.0.1");

let log = "";
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(SITE)], {
  env: { ...process.env, DECOY_ALERT_WEBHOOK: `http://127.0.0.1:${HOOK}/` },
});
server.stdout.on("data", (chunk) => (log += chunk));
server.stderr.on("data", (chunk) => (log += chunk));

const get = (path: string, headers: Record<string, string> = {}, method = "GET") =>
  fetch(base + path, { method, headers: { "x-forwarded-for": "203.0.113.7", ...headers }, redirect: "manual" });
const hits = () => log.split("\n").filter((line) => line.includes("SECURITY-DECOY {")).length;
const settle = () => sleep(500);

try {
  for (let i = 0; ; i++) {
    try {
      await fetch(`${base}/robots.txt`);
      break;
    } catch {
      assert(i < 60, `the site did not start:\n${log}`);
      await sleep(500);
    }
  }

  /* real pages are untouched and leave no record */
  for (const path of ["/", "/contact", "/careers", "/case-studies", "/philanthropy", "/robots.txt", "/sitemap.xml"]) {
    assert.equal((await get(path)).status, 200, path);
  }
  await settle();
  assert.equal(hits(), 0, "a real page was recorded as a decoy hit");
  for (const path of ["/robots.txt", "/sitemap.xml", "/"]) {
    const text = await (await get(path)).text();
    for (const word of ["/.env", "wp-login", "api/internal", DECOY_KEY]) assert(!text.includes(word), `${path} names ${word}`);
  }

  /* routine probes: logged, no alert */
  for (const path of ["/wp-login.php", "/wp-admin/setup-config.php", "/.git/config", "/xmlrpc.php", "/backup.zip"]) {
    const response = await get(path);
    assert.equal(response.status, 404, path);
    assert.match(response.headers.get("x-robots-tag") ?? "", /noindex/);
  }
  const env = await get("/.env");
  assert.equal(env.status, 200);
  assert((await env.text()).includes(DECOY_KEY), "the decoy .env has no key");
  await settle();
  assert.equal(hits(), 6);
  assert.equal(alerts.length, 0, "a routine probe raised an alert");

  /* following the bait alerts once, not once per request */
  assert.equal((await get(DECOY_API)).status, 401);
  assert.equal((await get(DECOY_API)).status, 401);
  await settle();
  assert.equal(alerts.length, 1);
  assert.match(alerts[0], /decoy address was visited/);

  /* using the key alerts, however it is sent, and grants nothing */
  const basic = `Basic ${Buffer.from(`admin:${DECOY_KEY}`).toString("base64")}`;
  const uses: [string, Record<string, string>, string][] = [
    [DECOY_API, { authorization: `Bearer ${DECOY_KEY}`, "x-forwarded-for": "203.0.113.8" }, "POST"],
    ["/wp-admin/", { authorization: basic, "x-forwarded-for": "203.0.113.9" }, "GET"],
    [`${DECOY_API}?key=${DECOY_KEY}`, { "x-forwarded-for": "203.0.113.10", "user-agent": "<!channel> @here" }, "GET"],
  ];
  for (const [path, headers, method] of uses) {
    /* a trailing slash is first redirected to the address without it */
    const response = await fetch(base + path, { method, headers });
    assert.equal(response.status, 401, path);
  }
  await settle();
  assert.equal(alerts.length, 4);
  for (const text of alerts.slice(1)) {
    assert.match(text, /decoy key was used/);
    assert(!text.includes(DECOY_KEY) && !/[<>@]/.test(text), `unsafe alert text: ${text}`);
  }

  /* the key opens nothing real */
  const webhook = await get("/api/revalidate", { authorization: `Bearer ${DECOY_KEY}` }, "POST");
  assert(webhook.status === 401 || webhook.status === 500, `revalidate answered ${webhook.status}`);

  console.log(`Decoys: all checks passed (${hits()} hits logged, ${alerts.length} alerts).`);
} finally {
  server.kill();
  hook.close();
}
