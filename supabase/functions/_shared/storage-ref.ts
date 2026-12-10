/** Downloads a former public Hub storage URL through an authorized client instead of an anonymous fetch. */
const PRIVATE = new Set(["job-attachments"]);

export function ownStorageLocation(raw: string, storageOrigin: string): { bucket: string; path: string } | null {
  try {
    const u = new URL(raw);
    if (u.origin !== new URL(storageOrigin).origin) return null;
    const m = u.pathname.match(/^\/storage\/v1\/object\/(?:public|sign)\/([^/]+)\/(.+)$/);
    if (!m || !PRIVATE.has(m[1])) return null;
    const path = decodeURIComponent(m[2]);
    return path.includes("..") ? null : { bucket: m[1], path };
  } catch { return null; }
}

/** Own-storage URLs use the given client (caller bearer → storage rules); anything else uses plain fetch as before. */
export async function fetchAttachmentBytes(url: string, client: any, storageOrigin: string): Promise<{ ok: boolean; bytes?: ArrayBuffer; type?: string; status: number }> {
  const loc = ownStorageLocation(url, storageOrigin);
  if (loc) {
    const { data, error } = await client.storage.from(loc.bucket).download(loc.path);
    if (error || !data) return { ok: false, status: 403 };
    return { ok: true, bytes: await data.arrayBuffer(), type: data.type, status: 200 };
  }
  const res = await fetch(url);
  if (!res.ok) return { ok: false, status: res.status };
  return { ok: true, bytes: await res.arrayBuffer(), type: res.headers.get("content-type") ?? undefined, status: res.status };
}
