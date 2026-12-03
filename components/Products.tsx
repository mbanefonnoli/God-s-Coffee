'use client';

import Image from 'next/image';
import { site, type Product } from '@/content/site';
import { formatPrice } from '@/lib/format';
import { useLang } from '@/lib/lang';
import Reveal from './Reveal';

function Card({ product, index }: { product: Product; index: number }) {
  const { t, u, lang } = useLang();

  return (
    <Reveal as="li" delay={(index % 4) * 60} className="flex h-full flex-col">
      {product.image ? (
        <div className="overflow-hidden rounded-sm bg-white">
          <Image
            src={product.image}
            alt={`${t(product.name)}${product.origin ? ` · ${t(product.origin)}` : ''}`}
            width={480}
            height={640}
            loading="lazy"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div
          className="flex items-center justify-center rounded-sm border-2 border-dashed border-hairline bg-cream/60 px-4 text-center"
          style={{ aspectRatio: '3 / 4' }}
        >
          <span className="text-xs tracking-wide text-muted-ink uppercase">
            {u('productPhotoSoon')}
          </span>
        </div>
      )}

      <h4 className="mt-4 font-display text-lg leading-snug text-ink">{t(product.name)}</h4>
      {product.origin && (
        <p className="text-xs font-semibold tracking-[0.14em] text-accent-ink uppercase">
          {t(product.origin)}
        </p>
      )}
      {product.notes && (
        <p className="mt-2 mb-3 text-sm leading-relaxed text-muted-ink">{t(product.notes)}</p>
      )}
      {product.details && (
        <p className="mt-1.5 mb-3 text-xs leading-relaxed text-muted-ink/85">{t(product.details)}</p>
      )}

      <div className="mt-auto flex flex-col gap-1 border-t border-hairline pt-3 sm:flex-row sm:items-baseline sm:gap-2">
        <span className="text-sm text-muted-ink">{product.size}</span>
        <span aria-hidden="true" className="leader hidden sm:block" />
        {product.price === null ? (
          <span className="self-start rounded-sm border border-dashed border-hairline px-2 py-0.5 text-xs tracking-wide text-muted-ink uppercase">
            {u('toBeConfirmed')}
          </span>
        ) : (
          <span className="text-base font-semibold tabular-nums text-ink">
            {formatPrice(product.price, lang)}
          </span>
        )}
      </div>
    </Reveal>
  );
}

export default function Products() {
  const { u } = useLang();
  const products: readonly Product[] = site.products;
  const groups = [
    { key: 'coffee' as const, label: u('shopCoffee') },
    { key: 'tea' as const, label: u('shopTea') },
  ];

  return (
    <section id="shop" aria-labelledby="shop-heading" className="paper bg-cream-soft">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <h2
            id="shop-heading"
            className="font-display text-3xl tracking-tight text-ink sm:text-5xl"
          >
            {u('shopHeading')}
          </h2>
          <p className="mt-3 max-w-xl text-base text-muted-ink">{u('shopIntro')}</p>
        </Reveal>

        {groups.map((group) => {
          const items = products.filter((p) => p.kind === group.key);
          if (items.length === 0) return null;
          return (
            <div key={group.key} className="mt-12">
              <h3 className="border-b border-hairline pb-2 text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase">
                {group.label}
              </h3>
              <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
                {items.map((product, index) => (
                  <Card key={product.id} product={product} index={index} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
