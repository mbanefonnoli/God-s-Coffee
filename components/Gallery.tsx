'use client';

import { site } from '@/content/site';
import type { Asset } from '@/app/page';
import { useLang } from '@/lib/lang';
import ExternalLink from './ExternalLink';
import Reveal from './Reveal';
import SmartImage from './SmartImage';

// Asymmetric grid: the first image is tall, the rest fill around it.
const LAYOUT = [
  { className: 'col-span-2 sm:col-span-2 sm:row-span-2', aspect: '1 / 1', width: 1200, height: 1200 },
  { className: '', aspect: '4 / 5', width: 700, height: 875 },
  { className: '', aspect: '4 / 5', width: 700, height: 875 },
  { className: '', aspect: '4 / 5', width: 700, height: 875 },
  { className: '', aspect: '4 / 5', width: 700, height: 875 },
];

export default function Gallery({ images }: { images: Asset[] }) {
  const { u } = useLang();
  const paths = site.images.gallery;

  return (
    <section aria-labelledby="gallery-heading" className="paper bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <h2
            id="gallery-heading"
            className="font-display text-3xl tracking-tight text-ink sm:text-5xl"
          >
            {u('galleryHeading')}
          </h2>
        </Reveal>

        <Reveal
          delay={60}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          {paths.map((src, index) => {
            const layout = LAYOUT[index] ?? LAYOUT[1];
            return (
              <div key={src} className={layout.className}>
                <SmartImage
                  src={images[index]?.src ?? src}
                  exists={images[index]?.exists ?? false}
                  alt={site.images.alt.gallery[index]}
                  width={layout.width}
                  height={layout.height}
                  aspect={layout.aspect}
                  sizes="(min-width: 640px) 50vw, 50vw"
                  className="h-full w-full rounded-sm object-cover"
                />
              </div>
            );
          })}
        </Reveal>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ExternalLink
            href={site.social.instagram}
            label={u('followInstagram')}
            className="flex min-h-12 items-center justify-center rounded-full bg-espresso px-6 text-center text-base font-semibold text-cream transition-colors hover:bg-espresso-soft"
          >
            {u('followInstagram')}
          </ExternalLink>
          <ExternalLink
            href={site.social.tiktok}
            label={u('watchTiktok')}
            className="flex min-h-12 items-center justify-center rounded-full border border-ink/25 px-6 text-center text-base font-semibold text-ink transition-colors hover:bg-cream-soft"
          >
            {u('watchTiktok')}
          </ExternalLink>
          <ExternalLink
            href={site.social.facebook}
            label={u('followFacebook')}
            className="flex min-h-12 items-center justify-center rounded-full border border-ink/25 px-6 text-center text-base font-semibold text-ink transition-colors hover:bg-cream-soft"
          >
            {u('followFacebook')}
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
