import { site } from "@/config/site";

/**
 * IndexNow (indexnow.org): tells Bing, Yandex, Seznam, Naver and Yep the moment a page changes. Bing's index
 * feeds Copilot and ChatGPT search, so new pages can show up in AI answers within hours instead of weeks.
 * The key is public by design: it is served at /<key>.txt so engines can verify the site owns it.
 */
export const INDEXNOW_KEY = "1f904c9e00c9620e51b194d89e75bfd7";

export async function submitToIndexNow(paths: string[]) {
  const host = new URL(site.url).host;
  // Only the live site may submit; previews and local builds would be rejected anyway.
  if (host !== "www.zaiphrlabs.com" || paths.length === 0) return { skipped: true };
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${site.url}/${INDEXNOW_KEY}.txt`,
      urlList: paths.map((p) => (p.startsWith("http") ? p : `${site.url}${p}`)),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  return { status: res.status };
}
