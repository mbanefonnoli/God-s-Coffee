'use client';

import { useSyncExternalStore } from 'react';
import { site } from '@/content/site';
import { parseDays, parseTimeRange } from '@/lib/format';
import { useLang } from '@/lib/lang';

const SHOP_TIMEZONE = 'Europe/Bucharest';
const DAY_ORDER = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

/* ---------------------------------------------------------------------------
   The clock is an external store, read through useSyncExternalStore so the
   prerendered HTML carries no time at all (the server snapshot is null) and the
   badge only appears after hydration. Rendering a time during SSR would either
   mismatch on hydration or bake the build time into a static page.
   --------------------------------------------------------------------------- */

let timer: ReturnType<typeof setInterval> | null = null;
const listeners = new Set<() => void>();
// Bucketed to the minute so the snapshot stays stable between re-renders.
let snapshot: number = Math.floor(Date.now() / 60000);

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  if (!timer) {
    timer = setInterval(() => {
      const next = Math.floor(Date.now() / 60000);
      if (next === snapshot) return;
      snapshot = next;
      for (const listener of listeners) listener();
    }, 30000);
  }
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

const getSnapshot = () => snapshot;
const getServerSnapshot = (): number | null => null;

/** Minutes since midnight and the weekday name, in the shop's own timezone. */
function shopNow(): { day: string; minutes: number } | null {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: SHOP_TIMEZONE,
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(new Date());
    const get = (type: string) => parts.find((p) => p.type === type)?.value;
    const day = get('weekday');
    const hour = Number(get('hour'));
    const minute = Number(get('minute'));
    if (!day || Number.isNaN(hour) || Number.isNaN(minute)) return null;
    if (!DAY_ORDER.includes(day)) return null;
    return { day, minutes: hour * 60 + minute };
  } catch {
    return null;
  }
}

function toMinutes(time: string): number | null {
  const [h, m] = time.split(':');
  const hours = Number(h);
  const mins = Number(m);
  if (Number.isNaN(hours) || Number.isNaN(mins)) return null;
  return hours * 60 + mins;
}

/** True when the shop is open right now, false when closed, null if unknown. */
function isOpenNow(): boolean | null {
  const now = shopNow();
  if (!now || site.hours.length === 0) return null;

  for (const entry of site.hours) {
    if (!parseDays(entry.days.en).includes(now.day)) continue;
    if (entry.closed) return false;
    const range = parseTimeRange(entry.time);
    if (!range) return null;
    const opens = toMinutes(range.opens);
    const closes = toMinutes(range.closes);
    if (opens === null || closes === null) return null;
    return now.minutes >= opens && now.minutes < closes;
  }
  // A weekday the owner did not list at all: treat as closed.
  return false;
}

export default function OpenNow({ className = '' }: { className?: string }) {
  const tick = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const { u } = useLang();

  // Null until hydrated, so the static HTML never claims a stale status.
  if (tick === null) return null;
  const open = isOpenNow();
  if (open === null) return null;

  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${
        open
          ? 'border-accent-ink/30 bg-accent-ink/10 text-accent-ink'
          : 'border-hairline bg-cream/60 text-muted-ink'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${open ? 'bg-accent-ink' : 'bg-muted-ink'}`}
      />
      {open ? u('openNow') : u('closedNow')}
    </p>
  );
}
