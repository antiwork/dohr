// Bindings from wrangler.jsonc, read through getCloudflareContext().env.
// Only the binding types are imported, so the Workers runtime types don't replace
// the DOM/Node globals the Next.js app is written against.
interface CloudflareEnv {
  DB: import("@cloudflare/workers-types").D1Database;
  FILES: import("@cloudflare/workers-types").R2Bucket;
  FILES_PUBLIC_URL: string;
  SPOTIFY_REDIRECT_URI: string;
}
