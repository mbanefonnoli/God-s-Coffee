'use client';

import { useState } from 'react';
import { site, type MenuCategory, type MenuItem } from '@/content/site';
import { formatPrice, isTodoL } from '@/lib/format';
import { useLang } from '@/lib/lang';
import Reveal from './Reveal';

function Row({ item }: { item: MenuItem }) {
  const { t, u, lang } = useLang();

  return (
    <li className="py-4">
      <div className="flex items-baseline">
        <h4 className="font-display text-lg leading-snug text-ink">
          {t(item.name)}
          {item.tag && !isTodoL(item.tag) && (
            <span className="ml-2 align-middle rounded-full bg-accent-ink/10 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wider text-accent-ink uppercase">
              {t(item.tag)}
            </span>
          )}
        </h4>
        <span aria-hidden="true" className="leader" />
        {item.price === null ? (
          <span className="shrink-0 rounded-sm border border-dashed border-hairline px-2 py-0.5 text-xs tracking-wide text-muted-ink uppercase">
            {u('toBeConfirmed')}
          </span>
        ) : (
          <span className="shrink-0 font-sans text-base font-semibold tabular-nums text-ink">
            {formatPrice(item.price, lang)}
          </span>
        )}
      </div>
      {(item.description && !isTodoL(item.description)) || item.size ? (
        <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted-ink">
          {item.description && !isTodoL(item.description) && t(item.description)}
          {item.description && !isTodoL(item.description) && item.size && ' · '}
          {item.size}
        </p>
      ) : null}
    </li>
  );
}

function Category({ category }: { category: MenuCategory }) {
  const { t } = useLang();

  return (
    <div className="break-inside-avoid">
      <h3 className="border-b border-hairline pb-2 text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase">
        {t(category.title)}
      </h3>
      <ul className="divide-y divide-hairline/60">
        {category.items.map((item, index) => (
          <Row key={`${category.id}-${index}`} item={item} />
        ))}
      </ul>
    </div>
  );
}

export default function Menu() {
  const { t, u } = useLang();
  const categories: readonly MenuCategory[] = site.menu;
  const [activeId, setActiveId] = useState<string | null>(categories[0]?.id ?? null);
  const active = categories.find((category) => category.id === activeId) ?? categories[0];

  return (
    <section id="menu" aria-labelledby="menu-heading" className="paper bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <h2
            id="menu-heading"
            className="font-display text-3xl tracking-tight text-ink sm:text-5xl"
          >
            {u('menuHeading')}
          </h2>
          <p className="mt-3 max-w-xl text-base text-muted-ink">{u('menuIntro')}</p>
        </Reveal>

        {categories.length === 0 ? (
          <div className="mt-10 rounded-sm border-2 border-dashed border-hairline bg-cream-soft/50 px-5 py-10 text-center">
            <p className="font-display text-lg text-ink">
              {u('toBeConfirmed')}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-ink">
              {u('menuPlaceholder')}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile: pill filters, one category at a time. */}
            <div className="mt-8 md:hidden">
              <div
                role="tablist"
                aria-label={u('menuCategoriesLabel')}
                className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2"
              >
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    id={`tab-${category.id}`}
                    aria-selected={active?.id === category.id}
                    aria-controls={`panel-${category.id}`}
                    onClick={() => setActiveId(category.id)}
                    className={`flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                      active?.id === category.id
                        ? 'border-accent-ink bg-accent-ink text-cream'
                        : 'border-hairline text-muted-ink'
                    }`}
                  >
                    {t(category.title)}
                  </button>
                ))}
              </div>
              {active && (
                <div
                  key={active.id}
                  role="tabpanel"
                  id={`panel-${active.id}`}
                  aria-labelledby={`tab-${active.id}`}
                  className="mt-6"
                >
                  <Category category={active} />
                </div>
              )}
            </div>

            {/* Desktop: everything at once, two columns. */}
            <div className="mt-10 hidden gap-x-14 gap-y-12 md:grid md:grid-cols-2">
              {categories.map((category, index) => (
                <Reveal key={category.id} delay={index * 60}>
                  <Category category={category} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
