import { site } from '@/content/site';
import { formatPrice, isTodoL, real } from '@/lib/format';

export const dynamic = 'force-static';

/** Plain-text summary of the business for LLMs and other agents. */
function buildLlmsTxt(): string {
  const lines: string[] = [`# ${site.name}`, ''];

  if (!isTodoL(site.tagline)) lines.push(site.tagline.en, '');
  if (!isTodoL(site.about)) lines.push('## About', site.about.en, '');

  if (site.menu.length > 0) {
    lines.push('## Menu');
    for (const category of site.menu) {
      lines.push('', `### ${category.title.en}`);
      for (const item of category.items) {
        const parts = [`- ${item.name.en}`];
        if (item.size) parts.push(`(${item.size})`);
        parts.push(`- ${item.price === null ? 'price to be confirmed' : formatPrice(item.price, 'en')}`);
        if (item.description && !isTodoL(item.description)) {
          parts.push(`- ${item.description.en}`);
        }
        lines.push(parts.join(' '));
      }
    }
    lines.push('');
  }

  if (site.products.length > 0) {
    lines.push('## To take home');
    for (const product of site.products) {
      const price = product.price === null ? 'price to be confirmed' : formatPrice(product.price, 'en');
      const origin = product.origin ? ` (${product.origin.en})` : '';
      const notes = product.notes ? ` ${product.notes.en}` : '';
      lines.push(`- ${product.name.en}${origin}, ${product.size} - ${price}.${notes}`);
    }
    lines.push('');
  }

  const address = real(site.address);
  const city = real(site.city);
  if (address || city) {
    lines.push('## Address', [address, city].filter(Boolean).join(', '), '');
  }

  if (site.hours.length > 0) {
    lines.push('## Opening hours');
    for (const entry of site.hours) {
      lines.push(`- ${entry.days.en}: ${entry.closed ? 'Closed' : entry.time}`);
    }
    lines.push('');
  }

  const phone = real(site.phone);
  const whatsapp = real(site.whatsapp);
  if (phone || whatsapp || real(site.email)) {
    lines.push('## Contact');
    if (phone) lines.push(`- Phone: ${phone}`);
    const email = real(site.email);
    if (email) lines.push(`- Email: ${email}`);
    if (whatsapp) lines.push(`- WhatsApp: https://wa.me/${whatsapp.replace(/\D/g, '')}`);
    lines.push('');
  }

  lines.push('## Links');
  lines.push(`- Instagram: ${site.social.instagram}`);
  lines.push(`- TikTok: ${site.social.tiktok}`);
  lines.push(`- Facebook: ${site.social.facebook}`);
  const mapsUrl = real(site.mapsUrl);
  if (mapsUrl) lines.push(`- Google Maps: ${mapsUrl}`);
  const url = real(site.siteUrl);
  if (url) lines.push(`- Website: ${url}`);
  lines.push('');

  return lines.join('\n');
}

export function GET(): Response {
  return new Response(buildLlmsTxt(), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
