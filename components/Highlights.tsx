'use client';

import { site } from '@/content/site';
import { useLang } from '@/lib/lang';
import Reveal from './Reveal';

/** Three short, factual points breaking the page between About and Gallery. */
export default function Highlights() {
  const { t } = useLang();
  const items = site.highlights;

  return (
    <section aria-labelledby="highlights-heading" className="bg-cream-soft">
      <h2 id="highlights-heading" className="sr-only">
        God&apos;s Coffee
      </h2>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <ul className="grid gap-8 sm:grid-cols-3 sm:gap-10">
          {items.map((item, index) => (
            <Reveal as="li" key={item.title.en} delay={index * 80}>
              <span
                aria-hidden="true"
                className="block text-xs font-semibold tracking-[0.25em] text-accent-ink"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-display text-xl leading-snug text-ink sm:text-2xl">
                {t(item.title)}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-ink sm:text-base">
                {t(item.text)}
              </p>
              <span aria-hidden="true" className="mt-5 block h-px w-12 bg-accent-ink/40" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
