'use client';

import { site } from '@/content/site';
import { isTodoL, real, telLink, waLink } from '@/lib/format';
import { useLang } from '@/lib/lang';
import ExternalLink from './ExternalLink';
import Placeholder from './Placeholder';
import OpenNow from './OpenNow';
import Reveal from './Reveal';

export default function Visit() {
  const { t, u } = useLang();
  const address = real(site.address);
  const city = real(site.city);
  const mapsUrl = real(site.mapsUrl);
  const phone = real(site.phone);
  const email = real(site.email);
  const tel = telLink(site.phone);
  const whatsapp = waLink(site.whatsapp, `${u('whatsappPrefill')} ${site.name}.`);
  const hours = site.hours;

  return (
    <section id="visit" aria-labelledby="visit-heading" className="bg-cream-soft">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <Reveal>
          <h2
            id="visit-heading"
            className="font-display text-3xl tracking-tight text-ink sm:text-5xl"
          >
            {u('visitHeading')}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase">
              {u('addressLabel')}
            </h3>
            {address ? (
              <address className="mt-3 text-lg leading-relaxed text-ink not-italic">
                {address}
                {city && (
                  <>
                    <br />
                    {city}
                  </>
                )}
                {!isTodoL(site.addressNote) && (
                  <>
                    <br />
                    <span className="text-base text-muted-ink">
                      {t(site.addressNote)}
                    </span>
                  </>
                )}
              </address>
            ) : (
              <div className="mt-3">
                <Placeholder />
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {mapsUrl ? (
                <ExternalLink
                  href={mapsUrl}
                  label={u('openInMaps')}
                  className="flex min-h-12 items-center justify-center rounded-full bg-espresso px-6 text-center text-base font-semibold text-cream transition-colors hover:bg-espresso-soft"
                >
                  {u('openInMaps')}
                </ExternalLink>
              ) : (
                <span className="flex min-h-12 flex-wrap items-center justify-center gap-x-2 rounded-full border-2 border-dashed border-hairline px-6 text-base font-semibold text-muted-ink">
                  {u('openInMaps')}
                  <span className="text-xs font-normal tracking-wide uppercase">
                    ({u('toBeConfirmed')})
                  </span>
                </span>
              )}
            </div>

            <h3 className="mt-10 text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase">
              {u('contactLabel')}
            </h3>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {tel && phone ? (
                <a
                  href={tel}
                  className="flex min-h-12 items-center justify-center rounded-full border border-ink/25 px-6 text-center text-base font-semibold text-ink transition-colors hover:bg-cream"
                >
                  {u('callUs')} · {phone}
                </a>
              ) : (
                <span className="flex min-h-12 flex-wrap items-center justify-center gap-x-2 rounded-full border-2 border-dashed border-hairline px-6 text-base font-semibold text-muted-ink">
                  {u('callUs')}
                  <span className="text-xs font-normal tracking-wide uppercase">
                    ({u('toBeConfirmed')})
                  </span>
                </span>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="flex min-h-12 items-center justify-center rounded-full border border-ink/25 px-6 text-center text-base font-semibold text-ink transition-colors hover:bg-cream"
                >
                  {u('emailUs')}
                </a>
              )}

              {whatsapp ? (
                <ExternalLink
                  href={whatsapp}
                  label={u('whatsappCta')}
                  className="flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-center text-base font-semibold text-espresso transition-colors hover:bg-accent-ink hover:text-cream"
                >
                  {u('whatsappCta')}
                </ExternalLink>
              ) : (
                <span className="flex min-h-12 flex-wrap items-center justify-center gap-x-2 rounded-full border-2 border-dashed border-hairline px-6 text-base font-semibold text-muted-ink">
                  {u('whatsappCta')}
                  <span className="text-xs font-normal tracking-wide uppercase">
                    ({u('toBeConfirmed')})
                  </span>
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase">
                {u('hoursLabel')}
              </h3>
              <OpenNow />
            </div>
            {hours.length === 0 ? (
              <div className="mt-3 rounded-sm border-2 border-dashed border-hairline bg-cream/60 px-5 py-8">
                <p className="font-display text-base text-ink">
                  {u('toBeConfirmed')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  {u('hoursPlaceholder')}
                </p>
              </div>
            ) : (
              <table className="mt-3 w-full border-collapse text-base">
                <caption className="sr-only">{u('hoursLabel')}</caption>
                <thead>
                  <tr>
                    <th scope="col" className="sr-only">
                      {u('daysColumn')}
                    </th>
                    <th scope="col" className="sr-only">
                      {u('timeColumn')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {hours.map((entry, index) => (
                    <tr key={index} className="border-b border-hairline/70 last:border-b-0">
                      <th
                        scope="row"
                        className="py-3 pr-4 text-left font-medium text-ink"
                      >
                        {t(entry.days)}
                      </th>
                      <td className="py-3 text-right tabular-nums text-muted-ink">
                        {entry.closed ? (
                          <span className="tracking-wide uppercase">{u('closedLabel')}</span>
                        ) : (
                          entry.time
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
