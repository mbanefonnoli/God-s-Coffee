'use client';

import { useLang } from '@/lib/lang';

export default function SkipLink() {
  const { u } = useLang();

  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-accent focus:px-5 focus:font-semibold focus:text-espresso"
    >
      {u('skipToContent')}
    </a>
  );
}
