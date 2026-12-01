'use client';

import type { ReactNode } from 'react';
import { useLang } from '@/lib/lang';

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Spoken label; the "opens in a new tab" note is appended automatically. */
  label?: string;
}

/** An outbound link that is always safe and always announces the new tab. */
export default function ExternalLink({
  href,
  children,
  className,
  label,
}: ExternalLinkProps) {
  const { u } = useLang();
  const base = label ?? (typeof children === 'string' ? children : undefined);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={base ? `${base} (${u('opensInNewTab')})` : undefined}
    >
      {children}
      {/* Only needed when there is no aria-label to carry the note. */}
      {base ? null : <span className="sr-only"> ({u('opensInNewTab')})</span>}
    </a>
  );
}
