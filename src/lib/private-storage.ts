import { supabase } from "@/integrations/supabase/client";

/** Buckets that were public and are now private: stored public URLs stay as stable references only. */
export const PRIVATE_LEGACY_BUCKETS = new Set(["job-attachments"]);
const SIGN_SECONDS = 300;

export function parseLegacyStorageUrl(raw: string | null | undefined, storageOrigin: string): { bucket: string; path: string } | null {
  if (!raw) return null;
  try {
    const u = new URL(raw, storageOrigin);
    if (u.origin !== new URL(storageOrigin).origin) return null;
    const m = u.pathname.match(/^\/storage\/v1\/object\/public\/([^/]+)\/(.+)$/);
    if (!m || !PRIVATE_LEGACY_BUCKETS.has(m[1])) return null;
    const path = decodeURIComponent(m[2]);
    return path.includes("..") ? null : { bucket: m[1], path };
  } catch { return null; }
}

const origin = () => import.meta.env.VITE_SUPABASE_URL as string;
const cache = new Map<string, { url: string; exp: number }>();

/** Signs with the signed-in user's own session; storage access rules decide, and nothing is cached beyond the URL lifetime. */
export async function resolvePrivateStorageUrl(raw: string): Promise<string | null> {
  const loc = parseLegacyStorageUrl(raw, origin());
  if (!loc) return raw;
  const key = `${loc.bucket}/${loc.path}`;
  const hit = cache.get(key);
  if (hit && hit.exp > Date.now()) return hit.url;
  const { data, error } = await supabase.storage.from(loc.bucket).createSignedUrl(loc.path, SIGN_SECONDS);
  if (error || !data?.signedUrl) return null;
  cache.set(key, { url: data.signedUrl, exp: Date.now() + (SIGN_SECONDS - 60) * 1000 });
  return data.signedUrl;
}

const MEDIA_ATTRS: Array<[string, string]> = [["IMG", "src"], ["IFRAME", "src"], ["VIDEO", "src"], ["SOURCE", "src"], ["EMBED", "src"], ["OBJECT", "data"]];

function rewriteMedia(el: Element) {
  for (const [tag, attr] of MEDIA_ATTRS) {
    if (el.tagName !== tag) continue;
    const v = el.getAttribute(attr);
    if (!v || !parseLegacyStorageUrl(v, origin())) continue;
    el.setAttribute(attr, "");
    void resolvePrivateStorageUrl(v).then(url => { if (url) el.setAttribute(attr, url); else el.setAttribute("data-private-file-denied", "true"); });
  }
}

let installed = false;
/** One app-wide bridge so every existing link, image and window.open to a former public file asks storage rules first. */
export function installPrivateStorageBridge() {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.addEventListener("click", e => {
    const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!a || !parseLegacyStorageUrl(a.href, origin())) return;
    e.preventDefault();
    const download = a.hasAttribute("download");
    const win = download ? null : window.open("", "_blank");
    void resolvePrivateStorageUrl(a.href).then(url => {
      if (!url) { win?.close(); window.alert("Du har ikke tilgang til denne filen, eller innloggingen er utløpt."); return; }
      if (win) win.location.href = url; else window.location.href = url;
    });
  }, true);
  const nativeOpen = window.open.bind(window);
  window.open = ((url?: string | URL, target?: string, features?: string) => {
    const s = url == null ? "" : String(url);
    if (!parseLegacyStorageUrl(s, origin())) return nativeOpen(url as any, target, features);
    const win = nativeOpen("", target ?? "_blank", features);
    void resolvePrivateStorageUrl(s).then(signed => { if (!signed) { win?.close(); return; } if (win) win.location.href = signed; });
    return win;
  }) as typeof window.open;
  const nativeFetch = window.fetch.bind(window);
  window.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const s = typeof input === "string" || input instanceof URL ? String(input) : null;
    if (!s || !parseLegacyStorageUrl(s, origin())) return nativeFetch(input as any, init);
    const signed = await resolvePrivateStorageUrl(s);
    if (!signed) return new Response(null, { status: 403 });
    return nativeFetch(signed, init);
  }) as typeof window.fetch;
  const scan = (root: Element) => { rewriteMedia(root); root.querySelectorAll("img,iframe,video,source,embed,object").forEach(rewriteMedia); };
  scan(document.documentElement);
  new MutationObserver(list => {
    for (const m of list) {
      if (m.type === "attributes" && m.target instanceof Element) rewriteMedia(m.target);
      m.addedNodes.forEach(n => { if (n instanceof Element) scan(n); });
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["src", "data"] });
}
