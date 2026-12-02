'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import type { Asset } from '@/app/page';
import { useLang } from '@/lib/lang';
import LangToggle from './LangToggle';
import type { UiKey } from '@/content/ui';

const LINKS: Array<{ href: string; key: UiKey }> = [
  { href: '#menu', key: 'navMenu' },
  { href: '#shop', key: 'navShop' },
  { href: '#about', key: 'navAbout' },
  { href: '#visit', key: 'navVisit' },
];

export default function Header({ logo }: { logo: Asset }) {
  const { u } = useLang();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Escape closes the mobile menu and returns focus to its trigger.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Move focus into the panel when it opens so keyboard users land there.
  useEffect(() => {
    if (open) panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline-dark bg-espresso text-cream">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2.5 text-cream"
          aria-label={site.name}
        >
          <Image
            src={logo.src}
            alt=""
            width={160}
            height={160}
            // Eager (it is above the fold) but deliberately not `priority`:
            // a preload here competes with the h1, which is the LCP element.
            loading="eager"
            className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
          />
          <span
            translate="no"
            className="font-display text-lg leading-none tracking-tight sm:text-xl"
          >
            {site.name}
          </span>
        </a>

        <nav aria-label={u('navMenu')} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {LINKS.map(({ href, key }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center px-3 text-sm font-medium text-muted-cream transition-colors hover:text-cream"
                >
                  {u(key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? u('closeMenuButton') : u('openMenuButton')}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-sm text-cream md:hidden"
          >
            <span aria-hidden="true" className="relative block h-4 w-6">
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-200 ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute top-1.5 left-0 block h-0.5 w-6 bg-current transition-opacity duration-200 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-current transition-transform duration-200 ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        ref={panelRef}
        hidden={!open}
        className="border-t border-hairline-dark bg-espresso md:hidden"
      >
        <nav aria-label={u('navMenu')}>
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {LINKS.map(({ href, key }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center border-b border-hairline-dark/60 py-3 text-base font-medium text-cream last:border-b-0"
                >
                  {u(key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
