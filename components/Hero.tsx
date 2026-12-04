'use client';

import { site } from '@/content/site';
import type { Asset } from '@/app/page';
import { isTodoL, waLink } from '@/lib/format';
import { useLang } from '@/lib/lang';
import ExternalLink from './ExternalLink';
import Placeholder from './Placeholder';
import Image from 'next/image';
import SmartImage from './SmartImage';

export default function Hero({ hero, logo }: { hero: Asset; logo: Asset }) {
  const { t, u } = useLang();
  const whatsapp = waLink(site.whatsapp, `${u('whatsappPrefill')} ${site.name}.`);
  const taglineMissing = isTodoL(site.tagline);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[min(calc(100svh-4rem),34rem)] flex-col justify-between overflow-hidden bg-espresso text-cream sm:min-h-[32rem]"
    >
      {/* Background: real photo when available, warm gradient otherwise. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {hero.exists ? (
          <SmartImage
            src={hero.src}
            exists
            alt={undefined}
            width={1584}
            height={672}
            aspect="3 / 2"
            priority
            sizes="100vw"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(120%_90%_at_20%_0%,#433024_0%,#1E1410_60%,#140D09_100%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/80 to-espresso/35" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-espresso/70 to-transparent" />
      </div>

      {logo.exists && (
        <div className="mx-auto w-full max-w-6xl px-4 pt-7 sm:px-6 sm:pt-9">
          <Image
            src={logo.src}
            alt=""
            width={160}
            height={160}
            loading="eager"
            className="h-16 w-16 sm:h-24 sm:w-24"
          />
        </div>
      )}

      <div className="mx-auto w-full max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-16">
        {!hero.exists && (
          <Placeholder label="photoPlaceholder" tone="dark" className="mb-5" />
        )}

        <h1
          id="hero-heading"
          className="font-display text-4xl leading-[1.05] tracking-tight text-cream sm:text-6xl lg:text-7xl"
        >
          {site.name}
        </h1>

        <div className="mt-4 max-w-xl">
          {taglineMissing ? (
            <Placeholder tone="dark" />
          ) : (
            <p className="text-base leading-relaxed text-muted-cream sm:text-lg">
              {t(site.tagline)}
            </p>
          )}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          {whatsapp ? (
            <ExternalLink
              href={whatsapp}
              label={u('whatsappCta')}
              className="flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-center text-base font-semibold text-espresso transition-colors hover:bg-cream"
            >
              {u('whatsappCta')}
            </ExternalLink>
          ) : (
            <span className="flex min-h-12 flex-wrap items-center justify-center gap-x-2 rounded-full border-2 border-dashed border-hairline-dark px-6 text-base font-semibold text-muted-cream">
              {u('whatsappCta')}
              <span className="text-xs font-normal tracking-wide uppercase">
                ({u('toBeConfirmed')})
              </span>
            </span>
          )}

          <a
            href="#menu"
            className="flex min-h-12 items-center justify-center rounded-full border border-cream/70 px-6 text-center text-base font-semibold text-cream transition-colors hover:bg-cream hover:text-espresso"
          >
            {u('menuCta')}
          </a>
        </div>
      </div>
    </section>
  );
}
