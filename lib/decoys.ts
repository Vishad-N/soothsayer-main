/**
 * Honeytokens: decoy addresses and a decoy key that nothing real uses. See docs/honeytokens.md.
 * Everything here is inert: the key opens nothing, and no reply is built from a real setting or file.
 * proxy.ts lists the addresses; a path added there needs no change here unless it should answer
 * differently from "not found".
 */

/** Made up. Its own prefix, so no secret scanner mistakes it for a real provider's key. */
export const DECOY_KEY = "sa_live_9f3c1e7ab4d24068a15d7c92e0b6f481";
export const DECOY_API = "/api/internal/export";

/** probe: routine scanning, logged only. trail: someone followed the bait. key: someone used the key. */
export type Level = "probe" | "trail" | "key";
export type Hit = { level: Level; status: number; body: string };
export type Entry = { level: Level; method: string; path: string; ip: string; agent: string; at: string };

const ENV_FILE = /^\/\.env(\.[a-z]+)?$/i;

function fakeEnv(origin: string) {
  return ["APP_ENV=production", `INTERNAL_API_URL=${origin}${DECOY_API}`, `INTERNAL_API_KEY=${DECOY_KEY}`, ""].join("\n");
}

/** True if the key was sent in a header (also inside Basic auth) or in the address. */
function carriesKey(headers: Headers, search: string) {
  if (search.includes(DECOY_KEY)) return true;
  for (const [, value] of headers) {
    if (value.includes(DECOY_KEY)) return true;
    const basic = /^basic\s+([a-z0-9+/=]+)$/i.exec(value);
    if (basic && Buffer.from(basic[1], "base64").toString().includes(DECOY_KEY)) return true;
  }
  return false;
}

export function inspect(url: { pathname: string; search: string; origin: string }, headers: Headers): Hit {
  if (carriesKey(headers, url.search)) return { level: "key", status: 401, body: "Unauthorized\n" };
  if (url.pathname.startsWith("/api/internal")) return { level: "trail", status: 401, body: "Unauthorized\n" };
  if (ENV_FILE.test(url.pathname)) return { level: "probe", status: 200, body: fakeEnv(url.origin) };
  return { level: "probe", status: 404, body: "Not Found\n" };
}

/* visitor-supplied text goes into a chat message: no markup, mentions or line breaks, and not too long */
const clean = (value: string | null | undefined) => (value ?? "").replace(/[<>@`\r\n]/g, " ").slice(0, 200);

/* only these fields are kept: never other headers, cookies, the query or the body */
export function describe(level: Level, method: string, path: string, headers: Headers): Entry {
  return {
    level,
    method: clean(method),
    path: clean(path),
    ip: clean(headers.get("x-forwarded-for")?.split(",")[0]),
    agent: clean(headers.get("user-agent")),
    at: new Date().toISOString(),
  };
}

/* one message per visitor and level in ten minutes, so a scanner cannot flood the channel */
const QUIET_MS = 10 * 60 * 1000;
const sent = new Map<string, number>();

export async function alert(entry: Entry) {
  const webhook = process.env.DECOY_ALERT_WEBHOOK;
  if (!webhook || entry.level === "probe") return;
  const who = `${entry.level} ${entry.ip}`;
  const now = Date.now();
  if (now - (sent.get(who) ?? 0) < QUIET_MS) return;
  if (sent.size > 500) sent.clear();
  sent.set(who, now);

  const what = entry.level === "key" ? "The decoy key was used" : "The decoy address was visited";
  const message = `${what}: ${entry.method} ${entry.path} from ${entry.ip || "unknown"} (${entry.agent}) at ${entry.at}`;
  try {
    /* "text" is read by Slack, "content" by Discord */
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message, content: message }),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
  } catch (error) {
    sent.delete(who);
    console.error("SECURITY-DECOY alert not delivered:", error instanceof Error ? error.message : error);
  }
}
