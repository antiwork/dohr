import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
};
const MAX_BYTES = 10 * 1024 * 1024;

// Stores a kiosk photo in the public FILES bucket (R2) and returns its URL.
export async function POST(request: Request): Promise<NextResponse> {
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) {
    // The previous Vercel Blob client posted JSON here for an upload token. A kiosk
    // still running that page has to be reloaded to get the new upload code.
    return NextResponse.json(
      { error: "Uploads changed. Reload the page and try again." },
      { status: 410 }
    );
  }

  const file = (await request.formData()).get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }
  const extension = EXTENSIONS[file.type];
  if (!extension) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File too large" }, { status: 413 });
  }

  const { env } = getCloudflareContext();
  const base = file.name.replace(/\.[^.]*$/, "").replace(/[^\w-]+/g, "_") || "photo";
  const key = `${base}-${crypto.randomUUID()}.${extension}`;
  await env.FILES.put(key, await file.arrayBuffer(), {
    httpMetadata: {
      contentType: file.type,
      cacheControl: "public, max-age=31536000, s-maxage=300",
    },
  });

  return NextResponse.json({ url: `${env.FILES_PUBLIC_URL}/${key}` });
}
