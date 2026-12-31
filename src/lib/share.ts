import type { NamePoem } from './poetry';
import type { PersonalQuote } from './quotes';

export function sanitizeRecipientName(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 48);
}

export function buildPersonalisedUrl(name: string): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  const cleaned = sanitizeRecipientName(name);
  if (cleaned) {
    url.searchParams.set('to', cleaned);
  }
  return url.toString();
}

export function buildShareMessage(
  name: string,
  poem?: NamePoem | null,
  quote?: PersonalQuote | null
): string {
  const recipient = sanitizeRecipientName(name) || 'Everyone';
  const shareUrl = buildPersonalisedUrl(recipient);
  const parts = [
    `HAPPY NEW YEAR 2027, ${recipient.toUpperCase()}!`,
    '',
    'Wishing everyone a distinguished year of purpose, good health, innovation, and memorable milestones.',
  ];
  if (quote) {
    parts.push('', `"${quote.text}"`);
  }
  if (poem) {
    parts.push('', ...poem.lines);
  }
  parts.push(
    '',
    'Experience your personalised 2027 edition:',
    shareUrl,
    '',
    'Team Rishu | Swarnim Inotecs'
  );
  return parts.join('\n');
}

export function buildQuoteShareMessage(name: string, quote: PersonalQuote): string {
  const recipient = sanitizeRecipientName(name) || 'Everyone';
  const shareUrl = buildPersonalisedUrl(recipient);
  return [
    `"${quote.text}"`,
    '',
    `— Dedicated to ${recipient} · New Year 2027`,
    shareUrl,
    '',
    'Team Rishu | Swarnim Inotecs',
  ].join('\n');
}

export function buildWhatsAppUrl(
  name: string,
  poem?: NamePoem | null,
  quote?: PersonalQuote | null
): string {
  return `https://wa.me/?text=${encodeURIComponent(buildShareMessage(name, poem, quote))}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function triggerNativeShare(
  name: string,
  poem?: NamePoem | null,
  quote?: PersonalQuote | null
): Promise<'shared' | 'aborted' | 'unavailable'> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return 'unavailable';
  }
  const recipient = sanitizeRecipientName(name) || 'Everyone';
  const shareUrl = buildPersonalisedUrl(recipient);
  try {
    await navigator.share({
      title: `Happy New Year 2027, ${recipient} — Swarnim Inotecs`,
      text: buildShareMessage(recipient, poem, quote),
      url: shareUrl,
    });
    return 'shared';
  } catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return 'aborted';
    }
    return 'unavailable';
  }
}
