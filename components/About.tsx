'use client';

import { site } from '@/content/site';
import type { Asset } from '@/app/page';
import { isTodoL } from '@/lib/format';
import { useLang } from '@/lib/lang';
import Placeholder from './Placeholder';
import Reveal from './Reveal';
import SmartImage from './SmartImage';

export default function About({ image }: { image: Asset }) {
  const { t, u } = useLang();
  const storyMissing = isTodoL(site.about);

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal>
          <h2
            id="about-heading"
            className="font-display text-3xl tracking-tight text-cream sm:text-5xl"
          >
            {u('aboutHeading')}
          </h2>
          <div className="mt-5">
            {storyMissing ? (
              <Placeholder tone="dark" />
            ) : (
              <p className="max-w-prose text-base leading-relaxed text-muted-cream sm:text-lg">
                {t(site.about)}
              </p>
            )}
          </div>
          <div aria-hidden="true" className="mt-8 h-px w-20 bg-accent" />
        </Reveal>

        <Reveal delay={80}>
          <SmartImage
            src={image.src}
            exists={image.exists}
            alt={site.images.alt.gallery[0]}
            width={1000}
            height={1250}
            aspect="4 / 5"
            tone="dark"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="w-full rounded-sm object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
