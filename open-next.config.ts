import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The only prerendered pages (/, /icon, /_not-found) never change after build, so
// they're served read-only from Workers Static Assets. No R2 bucket, queue or tag
// cache is needed: the app has no ISR, and its revalidatePath("/") calls are
// no-ops because "/" doesn't render any database data on the server.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
