# God's Coffee — landing page (MVP demo)

One-page static site. Next.js 16 (App Router, static export) + Tailwind CSS v4,
deployed to **Cloudflare Workers Static Assets** with Wrangler v4.

No SSR, no API routes, no middleware, no cookies, no analytics, no third-party
embeds. Social links and the map are plain outbound links.

## Commands

```bash
npm run dev       # local dev server
npm run build     # static export to ./out
npm run preview   # build, then serve ./out through Wrangler (http://127.0.0.1:8787)
npm run lint      # ESLint
npm run deploy    # build, then wrangler deploy
```

To deploy (first time):

```bash
npx wrangler login
npm run deploy
```

**Live demo:** https://gods-coffee.gods-coffee.workers.dev

The account's workers.dev subdomain is `gods-coffee` and the Worker is also
named `gods-coffee`, which is why the name appears twice in the hostname. The
Worker name comes from `wrangler.jsonc`; the subdomain is an account-level
setting in the Cloudflare dashboard (Compute > Workers & Pages > Subdomain).

`siteUrl` in `content/site.ts` is already set to the live URL, so canonical,
Open Graph and JSON-LD all point at it.

## Editing content

**Every** visible string, price, link and image path lives in
[content/site.ts](content/site.ts). UI chrome (button labels, section headings)
lives in [content/ui.ts](content/ui.ts). Components never hardcode copy.

Anything still marked `TODO` renders as a visible dashed placeholder reading
"To be confirmed" — never as invented data, and never as the raw word "TODO".
TODO fields are also omitted from the JSON-LD schema and from `llms.txt`.

Prices render as `14 lei` in Romanian and `14 RON` in English; set them as plain
numbers in `menu`.

## Images

Drop WebP files into [public/images/](public/images/) — see the README there for
the expected filenames and aspect ratios. Until a file exists the page shows a
placeholder block of the same aspect ratio, so layout never shifts. Add the
matching alt text to `site.images.alt`.

## Going live checklist

1. Fill in every TODO in `content/site.ts` (name, tagline, about, city, address,
   mapsUrl, hours, phone, whatsapp, menu, image alt text).
2. Add the owner's photos to `public/images/`.
3. Flip `indexable` to `true` — this switches `robots.txt` from `Disallow: /` to
   `Allow: /`, points it at the sitemap, and drops the `noindex` meta tag.
4. Re-run `npm run deploy`.

Before adding **any** form, newsletter signup or online ordering, a privacy
policy plus company details (legal name, CUI, registered address) are required —
see the note at the bottom of `content/site.ts`.
