import { SUPPORT_WHATSAPP_NUMBER } from '@/data/brand-facts';

export const WA_SITE_ORIGIN = 'https://www.sesoris.com';
export const WA_SITE_HOST = 'www.sesoris.com';

/** Absolute page URL (origin + pathname, no query string or hash). */
export function waPageUrl(pathname: string | null | undefined): string {
  const clean = (pathname || '/').split(/[?#]/)[0] || '/';
  return `${WA_SITE_ORIGIN}${clean.startsWith('/') ? clean : `/${clean}`}`;
}

/**
 * Builds a WhatsApp click-to-chat link whose prefilled text says which site and page the chat
 * came from, followed by the CTA's own intent.
 */
export function buildWhatsAppUrl(pathname: string | null | undefined, intent: string, extra?: string): string {
  const lines = [`Hi Sesoris, I'm from ${WA_SITE_HOST}. Page: ${waPageUrl(pathname)}. ${intent}`.trim()];
  if (extra && extra.trim()) lines.push('', extra.trim());
  // Direct api.whatsapp.com URL (the exact target wa.me 302s to), so pages stop
  // linking to a redirect (Ahrefs "Page has links to redirect", 2026-12-13).
  return `https://api.whatsapp.com/send/?phone=${SUPPORT_WHATSAPP_NUMBER}&text=${encodeURIComponent(lines.join('\n'))}&type=phone_number&app_absent=0`;
}
