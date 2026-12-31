import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, ExternalLink, Link2, Share2, X } from 'lucide-react';
import {
  buildPersonalisedUrl,
  buildShareMessage,
  buildWhatsAppUrl,
  copyToClipboard,
  triggerNativeShare,
} from '../lib/share';
import { downloadKeepsakeCard } from '../lib/keepsake';
import type { NamePoem } from '../lib/poetry';
import type { PersonalQuote } from '../lib/quotes';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  name: string;
  poem: NamePoem;
  quote: PersonalQuote;
}

export default function ShareModal({ open, onClose, name, poem, quote }: ShareModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [nativeStatus, setNativeStatus] = useState<string | null>(null);

  const shareUrl = buildPersonalisedUrl(name);
  const shareMessage = buildShareMessage(name, poem, quote);
  const whatsAppUrl = buildWhatsAppUrl(name, poem, quote);

  const handleNativeShare = async () => {
    setNativeStatus(null);
    const result = await triggerNativeShare(name, poem, quote);
    if (result === 'shared') {
      setNativeStatus('Shared successfully.');
    } else if (result === 'unavailable') {
      setNativeStatus('Native sharing is unavailable here. Use WhatsApp or copy below.');
    }
  };

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleCopyMessage = async () => {
    const ok = await copyToClipboard(shareMessage);
    if (ok) {
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    const ok = await downloadKeepsakeCard(name, poem, quote);
    setDownloading(false);
    if (ok) {
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2600);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/82 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-obsidian relative w-full max-w-lg rounded-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close share dialog"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
              Share Personalised Edition
            </p>
            <h2
              id="share-modal-title"
              className="font-display mt-2 text-2xl font-semibold text-white"
            >
              Share {name}&apos;s 2027 Wish
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/65">
              Includes the personalised quote, poem, and link from Team Rishu at Swarnim Inotecs.
            </p>

            <div className="mt-6 rounded-xl border border-[#D4AF37]/20 bg-[#050505]/65 p-4">
              <p className="max-h-32 overflow-y-auto whitespace-pre-line text-xs leading-relaxed text-[#F7E7B0]/85">
                {shareMessage}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gold-metallic px-4 py-2.5 text-sm font-semibold text-[#050505] transition-opacity hover:opacity-95 whitespace-nowrap cursor-pointer"
              >
                <Share2 className="h-4 w-4 shrink-0" />
                Native Share
              </button>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#111318] px-4 py-2.5 text-sm font-medium text-[#F7E7B0] transition-colors hover:border-[#F7E7B0] hover:bg-[#D4AF37]/15 whitespace-nowrap"
              >
                <ExternalLink className="h-4 w-4 shrink-0" />
                Share on WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#D4AF37]/45 hover:bg-white/[0.08] whitespace-nowrap cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-[#F7E7B0]" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Link2 className="h-4 w-4 shrink-0" />
                    Copy Personalised Link
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#D4AF37]/45 hover:bg-white/[0.08] whitespace-nowrap cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-[#F7E7B0]" />
                    Message Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" />
                    Copy Greeting Text
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="mt-3 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/25 bg-transparent px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:border-[#D4AF37]/60 hover:text-[#F7E7B0] disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4 shrink-0 text-[#F7E7B0]" />
                  Keepsake Card Saved
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 shrink-0" />
                  {downloading ? 'Creating Keepsake...' : 'Save Keepsake Card (PNG)'}
                </>
              )}
            </button>

            {nativeStatus && (
              <p className="mt-3 text-center text-xs text-[#F7E7B0]/85" role="status">
                {nativeStatus}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
