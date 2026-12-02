// the public pages a dashboard change can alter, by Cloudflare Cache-Tag. next.config.mjs gives each page its tag and
// refreshPublicPages (lib/ops/public-pages.ts) purges the tag and the addresses when a change lands, so the change shows
// at once instead of when Cloudflare's two hour copy runs out. A page's RSC payload carries the same tag as its HTML.
export const PUBLIC_CACHE_TAGS = {
  "open-source": ["/open-source", "/open-source/search-index", "/stats"],
  guestbook: ["/guestbook"],
  friends: ["/friends"],
}
