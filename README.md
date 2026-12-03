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

## What is on the page

Header · hero · menu · **La pachet** (retail) · about · highlights · gallery ·
visit · footer, plus a sticky Call/WhatsApp bar on mobile.

## Editing content

**Every** visible string, price, link and image path lives in
[content/site.ts](content/site.ts). UI chrome (button labels, section headings)
lives in [content/ui.ts](content/ui.ts). Components never hardcode copy.

- `menu` — the drinks board, grouped into categories
- `products` — the retail coffee and tea, each with its own photo
- `highlights` — the three points between About and the gallery
- `hours` — an entry with `closed: true` renders "Închis"/"Closed" and is
  left out of the opening-hours schema

Prices are plain numbers and render as `14 lei` in Romanian, `14 RON` in
English. A `price` of `null` renders a dashed "to be confirmed" chip instead
of a number — never a guess.

Anything still marked `TODO` renders as a visible placeholder, never as the
raw word "TODO", and TODO fields are omitted from the JSON-LD and `llms.txt`.

## Images

Put new photos in [photos-inbox/](photos-inbox/), not in `public/images/`:
they need cropping and converting to WebP first. See the README in each folder.

Each image URL carries a content hash computed at build time, so replacing a
photo under the same filename still reaches browsers immediately despite the
long cache lifetime in `public/_headers`.

`public/images/hero.webp` is the only illustration left on the site; everything
else is a real photo. A wide shot of the interior would replace it.

## Going live checklist

1. Replace the `about` paragraph — the last `MOCK:` marker in `content/site.ts`.
2. Flip `indexable` to `true`. That switches `robots.txt` from `Disallow: /` to
   `Allow: /`, points it at the sitemap, and drops the `noindex` meta tag.
3. Re-run `npm run deploy`.

Before adding **any** form, newsletter signup or online ordering, a privacy
policy plus company details (legal name, CUI, registered address) are required —
see the note at the bottom of `content/site.ts`.
