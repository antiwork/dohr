import { getCloudflareContext } from "@opennextjs/cloudflare";

// The D1 database bound as DB in wrangler.jsonc.
export function db(): CloudflareEnv["DB"] {
  return getCloudflareContext().env.DB;
}

// Timestamps are stored as UTC "YYYY-MM-DD HH:MM:SS.SSS" text, which browsers
// don't parse consistently. Return ISO 8601 with a Z so `new Date()` on the client
// gets the same instant the Postgres driver's Date did.
export function utcIso(value: string): string {
  return new Date(value.replace(" ", "T") + "Z").toISOString();
}
