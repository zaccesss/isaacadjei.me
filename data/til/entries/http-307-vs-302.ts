import type { TILEntry } from "../index"

const _http_307_vs_302: TILEntry = {
    id: "http-307-vs-302",
    title: "HTTP 307 keeps the request method, while 302 may not",
    date: "2026-12-23",
    category: "Web",
    published: true,
    body: "Browsers have long turned a POST into a GET when following a 302, which is why HTTP/1.1 added 307. [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-307-temporary-redirect) now says the client must not change the method when following it. 308 is the permanent version of the same promise. In practice: redirect after a successful form post with [303](https://www.rfc-editor.org/rfc/rfc9110.html#name-303-see-other) or 302 so the browser lands on a page with GET. Use 307 or 308 when the same request has to arrive somewhere else unchanged.",
    detail: [
      {
        type: "code",
        lang: "text",
        code: `POST /login  ->  302 Found, Location: /dashboard
  browser follows with GET /dashboard        (method changed)

POST /api/upload  ->  307 Temporary Redirect, Location: /v2/upload
  client follows with POST /v2/upload        (method and body kept)`,
        caption: "Same redirect idea, very different result",
      },
      {
        type: "note",
        text: "Middleware that answers every unauthenticated request with a 307 to a sign-in page catches more than pages. Static files such as robots.txt and icons get redirected too, so give them an allowlist.",
      },
    ],
    tags: ["HTTP", "web", "redirects"],
    source: { label: "RFC 9110: HTTP Semantics, 307 Temporary Redirect", url: "https://www.rfc-editor.org/rfc/rfc9110.html#name-307-temporary-redirect" },
  }

export default _http_307_vs_302
