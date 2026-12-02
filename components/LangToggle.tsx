'use client';

import { useLang } from '@/lib/lang';
import type { Lang } from '@/content/site';

const OPTIONS: Array<{ code: Lang; short: string }> = [
  { code: 'ro', short: 'RO' },
  { code: 'en', short: 'EN' },
];

export default function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, u } = useLang();

  return (
    <div
      role="group"
      aria-label={u('langLabel')}
      translate="no"
      className={`flex items-center gap-1 rounded-full border border-hairline-dark/60 p-0.5 ${className}`}
    >
      {OPTIONS.map(({ code, short }, index) => (
        <span key={code} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="px-0.5 text-muted-cream/50">
              |
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            lang={code}
            className={`flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm font-semibold tracking-wide transition-colors ${
              lang === code
                ? 'bg-accent text-espresso'
                : 'text-muted-cream hover:text-cream'
            }`}
          >
            <span aria-hidden="true">{short}</span>
            <span className="sr-only">{code === 'ro' ? u('langRo') : u('langEn')}</span>
          </button>
        </span>
      ))}
    </div>
  );
}
