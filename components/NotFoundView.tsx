'use client';

import Link from 'next/link';
import { site } from '@/content/site';
import { useLang } from '@/lib/lang';

export default function NotFoundView() {
  const { u } = useLang();

  return (
    <main
      id="main"
      className="flex min-h-svh items-center justify-center bg-espresso px-4 text-cream"
    >
      <div className="max-w-md text-center">
        <p className="font-display text-sm tracking-[0.2em] text-accent uppercase">
          {site.name}
        </p>
        <h1 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">
          {u('notFoundTitle')}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-cream">
          {u('notFoundBody')}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-base font-semibold text-espresso transition-colors hover:bg-cream"
        >
          {u('backHome')}
        </Link>
      </div>
    </main>
  );
}
