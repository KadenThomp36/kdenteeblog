import { put } from "@vercel/blob";

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

// Uploads an image to the project's Vercel Blob store and returns its public URL.
// Credentials come from the env vars Vercel adds when the store is connected.
export async function uploadImage(file: File): Promise<string> {
  // The editor compresses images in the browser first, which can drop the
  // original filename, so the extension comes from the content type.
  const extension = EXTENSIONS[file.type];
  if (!extension) {
    throw new Error(`Unsupported image type: ${file.type || "unknown"}`);
  }

  const { url } = await put(
    `blog-images/${crypto.randomUUID()}.${extension}`,
    file,
    { access: "public", contentType: file.type },
  );

  return url;
}
