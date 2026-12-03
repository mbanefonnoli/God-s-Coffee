import type { Metadata } from 'next';
import { DM_Serif_Display, Manrope } from 'next/font/google';
import { site } from '@/content/site';
import { isTodoL, parseDays, parseTimeRange, phoneDigits, real } from '@/lib/format';
import { LangProvider } from '@/lib/lang';
import SkipLink from '@/components/SkipLink';
import './globals.css';

// DM Serif Display ships a single 400 weight, so the display face costs ~20 KB
// instead of the ~115 KB a variable serif needs - and the h1 is the LCP element.
const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  display: 'swap',
  variable: '--font-display-face',
});

const manrope = Manrope({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-manrope',
});

const city = real(site.city);
const description = isTodoL(site.tagline) ? undefined : site.tagline.ro;
const canonical = real(site.siteUrl) ?? undefined;

export const metadata: Metadata = {
  title: city ? `${site.name} | Cafenea în ${city}` : `${site.name} | Cafenea`,
  description,
  metadataBase: canonical ? new URL(canonical) : undefined,
  alternates: canonical ? { canonical: '/' } : undefined,
  robots: site.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: city ? `${site.name} | Cafenea în ${city}` : site.name,
    description,
    locale: 'ro_RO',
    url: canonical ?? undefined,
    images: [{ url: site.images.hero, width: 1920, height: 1280 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description,
    images: [site.images.hero],
  },
};

/** CafeOrCoffeeShop schema, built only from values that are real data. */
function buildJsonLd() {
  const address = real(site.address);
  const phone = real(site.phone);
  const email = real(site.email);
  const mapsUrl = real(site.mapsUrl);

  const openingHoursSpecification = site.hours
    .map((entry) => {
      if (entry.closed) return null;
      const range = parseTimeRange(entry.time);
      const days = parseDays(entry.days.en);
      if (!range || days.length === 0) return null;
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days,
        opens: range.opens,
        closes: range.closes,
      };
    })
    .filter((entry) => entry !== null);

  const sameAs = [site.social.instagram, site.social.tiktok, site.social.facebook].filter(
    (url) => !!real(url),
  );

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: site.name,
    priceRange: '$$',
    servesCuisine: 'Coffee',
  };

  if (canonical) schema.url = canonical;
  if (canonical) schema.image = `${canonical.replace(/\/$/, '')}${site.images.hero}`;
  if (phone) schema.telephone = `+${phoneDigits(phone)}`;
  if (email) schema.email = email;
  if (address || city) {
    schema.address = {
      '@type': 'PostalAddress',
      ...(address ? { streetAddress: address } : {}),
      ...(city ? { addressLocality: city } : {}),
      addressCountry: 'RO',
    };
  }
  if (openingHoursSpecification.length > 0) {
    schema.openingHoursSpecification = openingHoursSpecification;
  }
  if (mapsUrl) schema.hasMap = mapsUrl;
  if (sameAs.length > 0) schema.sameAs = sameAs;

  return schema;
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${dmSerifDisplay.variable} ${manrope.variable}`}>
      <head>
        {/* The noindex/nofollow meta tag comes from `metadata.robots` above,
            driven by site.indexable - no need to emit it twice here. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
        {/* Marks that JS is available, so scroll-reveal never hides content
            for users without it. Runs before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>
        <LangProvider>
          <SkipLink />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
