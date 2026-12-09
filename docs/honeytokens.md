# Honeytokens (decoys)

Addresses and a key that nothing real uses, so any use of them is a sign that someone is looking for a way in.
They grant no access. Code: `proxy.ts` (the list of addresses) and `lib/decoys.ts`. Check with
`npm run build`, then `npm run test:decoys`.

## What is placed

| Decoy | Reply | Level |
| --- | --- | --- |
| `/.env`, `/.env.local`, `/.env.production`, `/.env.backup` | a made-up settings file with a decoy key and `/api/internal/export` | probe |
| `/.git/config`, `/wp-login.php`, `/wp-config.php(.bak)`, `/wp-admin/…`, `/xmlrpc.php`, `/phpmyadmin/…`, `/administrator/…`, `/backup.zip`, `/backup.sql`, `/database.sql` | "Not Found" | probe |
| `/api/internal/…` (only the fake settings file and this repository name it) | "Unauthorized" | trail |
| the decoy key, sent to any address above in a header or the address | "Unauthorized" | key |

No page links to them and they are not in `robots.txt` or the sitemap. Real pages, forms and files never
run this code. The forms already had their own spam trap (`_gotcha`), which is unchanged.

## How a hit reaches us

- Every hit writes one line starting `SECURITY-DECOY` to the server log (Vercel: project, Logs, search for it).
  Vercel keeps these logs only for a short time, depending on the plan.
- `trail` and `key` hits are also posted to `DECOY_ALERT_WEBHOOK` if it is set (a Slack or Discord incoming
  webhook URL, set in Vercel's environment variables, then redeploy). **Until it is set, nobody is told.**
  At most one message per visitor and level in ten minutes on each server instance.
- `probe` hits are routine internet scanning and are never sent.
- The key is seen only on the decoy addresses, and not inside a request body.

## When an alert arrives

1. **trail**: someone read the fake settings file (or this source code) and followed it. Note the time,
   address and browser. Look at the logs for the same address, and block it in the Vercel Firewall if it persists.
2. **key**: someone tried the key. As above, and also ask where they got it. The usual answer is the fake
   settings file, which the log shows as an earlier `/.env` hit. If there is no such hit (check how far back
   the logs go), the source code may have leaked: check who can read the repository and rotate the real
   secrets (`SANITY_WEBHOOK_SECRET`, `SANITY_API_WRITE_TOKEN`, hosting and Sanity logins).
3. Nothing needs to be taken down: the key opens nothing.

## Good to know

- A security scanner or audit will report an exposed `/.env`. This is that decoy; tell the auditor.
- A new decoy is a new line in the `matcher` in `proxy.ts`. Never use a real value, a real setting's name, a
  real provider's key format or an address a visitor or the old site uses.
- To remove the decoys, delete `proxy.ts`, `lib/decoys.ts` and `scripts/test-decoys.ts`.

These are classic web decoys. The Anthropic article
[Containing AI agents with honeytokens](https://www.anthropic.com/research/honeytokens) describes something
else (strings that stop an AI agent, using Claude Enterprise inference hooks), which is not set up here.
