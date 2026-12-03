'use client';

import { site } from '@/content/site';
import { useLang } from '@/lib/lang';
import ExternalLink from './ExternalLink';

export default function Footer({ year }: { year: number }) {
  const { u } = useLang();

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl tracking-tight">{site.name}</p>
          <ul className="flex flex-wrap gap-4">
            <li>
              <ExternalLink
                href={site.social.instagram}
                label="Instagram"
                className="flex min-h-11 items-center text-base font-medium text-muted-cream transition-colors hover:text-cream"
              >
                Instagram
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={site.social.facebook}
                label="Facebook"
                className="flex min-h-11 items-center text-base font-medium text-muted-cream transition-colors hover:text-cream"
              >
                Facebook
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={site.social.tiktok}
                label="TikTok"
                className="flex min-h-11 items-center text-base font-medium text-muted-cream transition-colors hover:text-cream"
              >
                TikTok
              </ExternalLink>
            </li>
          </ul>
        </div>

        <div className="mt-8 border-t border-hairline-dark pt-6 text-sm text-muted-cream">
          <p>
            © {year} {site.name}. {u('rightsReserved')}
          </p>
          <p className="mt-1">{u('noCookies')}</p>
        </div>
      </div>
    </footer>
  );
}
