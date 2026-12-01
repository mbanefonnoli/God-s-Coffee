'use client';

import Image from 'next/image';
import type { L } from '@/content/site';
import { isTodoL } from '@/lib/format';
import { useLang } from '@/lib/lang';
import Placeholder from './Placeholder';

interface SmartImageProps {
  src: string;
  /** Whether the file actually exists in public/ (resolved at build time). */
  exists: boolean;
  alt: L | undefined;
  width: number;
  height: number;
  /** CSS aspect-ratio for the placeholder shown when the file is missing. */
  aspect: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  tone?: 'light' | 'dark';
}

/**
 * Renders a real image when the file is present, otherwise a labelled
 * placeholder of the same aspect ratio - never a broken image or a stock photo.
 */
export default function SmartImage({
  src,
  exists,
  alt,
  width,
  height,
  aspect,
  className = '',
  priority = false,
  sizes,
  tone = 'light',
}: SmartImageProps) {
  const { t } = useLang();

  if (!exists) {
    return (
      <Placeholder variant="photo" aspect={aspect} tone={tone} className={className} />
    );
  }

  // A missing/TODO alt means we cannot describe it, so treat it as decorative.
  const altText = isTodoL(alt) ? '' : t(alt as L);

  return (
    <Image
      src={src}
      alt={altText}
      width={width}
      height={height}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      sizes={sizes}
      className={className}
    />
  );
}
