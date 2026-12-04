// Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep) after a deploy.
//
//   node scripts/seo/indexnow.mjs            # every URL in the live sitemap
//   node scripts/seo/indexnow.mjs /blog/x /  # just these paths
//
// The key must match lib/indexnow.ts and the file public/<key>.txt must be live first.
const SITE = "https://www.zaiphrlabs.com";
const KEY = "1f904c9e00c9620e51b194d89e75bfd7";

const args = process.argv.slice(2);
let urls = args.map((p) => (p.startsWith("http") ? p : `${SITE}${p}`));
if (!urls.length) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const check = await fetch(`${SITE}/${KEY}.txt`);
if (!check.ok || (await check.text()).trim() !== KEY) {
  console.error(`Key file ${SITE}/${KEY}.txt is not live yet. Deploy first.`);
  process.exit(1);
}
for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
  });
  console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.slice(i, i + 10000).length} URLs`);
}
