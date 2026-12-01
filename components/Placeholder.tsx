'use client';

import { useLang } from '@/lib/lang';
import type { UiKey } from '@/content/ui';

interface PlaceholderProps {
  /** Which dictionary line to show. Defaults to the generic "To be confirmed". */
  label?: UiKey;
  /** CSS aspect-ratio, e.g. "4 / 5". Only used for photo placeholders. */
  aspect?: string;
  variant?: 'photo' | 'text';
  className?: string;
  /** On dark sections, flip the hairline and text colours. */
  tone?: 'light' | 'dark';
}

/**
 * Renders a TODO value as an obvious, deliberate placeholder so nobody mistakes
 * it for real content. Never shows the raw word "TODO".
 */
export default function Placeholder({
  label,
  aspect,
  variant = 'text',
  className = '',
  tone = 'light',
}: PlaceholderProps) {
  const { u } = useLang();
  const key: UiKey = label ?? (variant === 'photo' ? 'photoPlaceholder' : 'toBeConfirmed');

  const border = tone === 'dark' ? 'border-hairline-dark' : 'border-hairline';
  const text = tone === 'dark' ? 'text-muted-cream' : 'text-muted-ink';
  const fill = tone === 'dark' ? 'bg-espresso-soft/60' : 'bg-cream-soft/60';

  if (variant === 'photo') {
    return (
      <div
        className={`flex items-center justify-center rounded-sm border-2 border-dashed px-4 text-center ${border} ${fill} ${className}`}
        style={{ aspectRatio: aspect ?? '4 / 3' }}
      >
        <span className={`text-xs tracking-wide uppercase ${text}`}>{u(key)}</span>
      </div>
    );
  }

  return (
    <p
      className={`inline-flex rounded-sm border border-dashed px-3 py-1.5 text-sm ${border} ${fill} ${text} ${className}`}
    >
      {u(key)}
    </p>
  );
}
