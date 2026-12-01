'use client';

import { site } from '@/content/site';
import { telLink, waLink } from '@/lib/format';
import { useLang } from '@/lib/lang';

/**
 * Thumb-reach contact bar, mobile only. Hidden from screen readers and from
 * keyboard order because both actions already exist in the Visit section -
 * announcing them twice would just pad the tab sequence.
 */
export default function MobileContactBar() {
  const { u } = useLang();
  const tel = telLink(site.phone);
  const whatsapp = waLink(site.whatsapp, `${u('whatsappPrefill')} ${site.name}.`);
  if (!tel && !whatsapp) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-cream/95 backdrop-blur-sm md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-6xl gap-2 px-3 py-2">
        {tel && (
          <a
            href={tel}
            tabIndex={-1}
            className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-ink/20 px-4 text-sm font-semibold text-ink"
          >
            {u('callUs')}
          </a>
        )}
        {whatsapp && (
          <a
            href={whatsapp}
            tabIndex={-1}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-accent px-4 text-sm font-semibold text-espresso"
          >
            WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
