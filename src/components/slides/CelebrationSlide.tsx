import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Download, Quote, RefreshCw, Share2, Sparkles } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import type { NamePoem } from '../../lib/poetry';
import type { PersonalQuote } from '../../lib/quotes';
import { buildQuoteShareMessage, copyToClipboard } from '../../lib/share';
import { downloadKeepsakeCard } from '../../lib/keepsake';
import { assetUrl } from '../../lib/assets';

const CELEBRATION_BG = assetUrl('/src/assets/images/golden_light_prism_1798739967855.jpg');

interface CelebrationSlideProps {
  name: string;
  poem: NamePoem;
  quote: PersonalQuote;
  onShufflePoem: () => void;
  onShuffleQuote: () => void;
  onSaveQuoteToMemories: (note: string, mood: string) => void;
  onNext: () => void;
  onCelebrateBurst: () => void;
}

export default function CelebrationSlide({
  name,
  poem,
  quote,
  onShufflePoem,
  onShuffleQuote,
  onSaveQuoteToMemories,
  onNext,
  onCelebrateBurst,
}: CelebrationSlideProps) {
  const displayName = name.toUpperCase();
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedCard, setSavedCard] = useState(false);

  const handleCopyQuote = async () => {
    const ok = await copyToClipboard(buildQuoteShareMessage(name, quote));
    if (ok) {
      setCopiedQuote(true);
      window.setTimeout(() => setCopiedQuote(false), 2000);
    }
  };

  const handleDownloadKeepsake = async () => {
    setDownloading(true);
    const ok = await downloadKeepsakeCard(name, poem, quote);
    setDownloading(false);
    if (ok) {
      setSavedCard(true);
      window.setTimeout(() => setSavedCard(false), 2400);
    }
  };

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-[#050505] px-5 py-24 sm:px-8">
      <img
        src={CELEBRATION_BG}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#050505]/82 via-[#050505]/52 to-[#050505]/92"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-5xl"
      >
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.28em] text-[#D4AF37]">
            SWARNIM INOTECS · 2027 EDITION
          </p>
          <h2 className="font-display text-balance mt-3 text-3xl font-bold leading-[1.14] tracking-[0.03em] text-white sm:text-5xl">
            HAPPY NEW YEAR 2027,{' '}
            <span className="text-gold-metallic block sm:inline">{displayName}!</span>
          </h2>
        </div>

        {/* Side-by-Side Keepsake Quote Card + Personalized Poem */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sharable Personalized Quote Card */}
          <motion.div
            key={quote.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-obsidian flex flex-col justify-between rounded-3xl border border-[#F7E7B0]/30 p-7 sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
                  Keepsake Quote · {quote.theme}
                </p>
                <Quote className="h-5 w-5 text-[#D4AF37]/65" />
              </div>

              <p className="font-display mt-5 text-xl font-medium italic leading-relaxed text-[#F7E7B0] sm:text-2xl">
                &ldquo;{quote.text}&rdquo;
              </p>

              <p className="mt-5 text-xs tracking-[0.14em] text-white/50">
                Dedicated to {name} · Team Rishu
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onShuffleQuote}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-white/[0.04] px-3.5 text-xs font-medium text-white/85 transition-colors hover:border-[#F7E7B0] hover:text-[#F7E7B0] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                New Quote
              </button>

              <button
                type="button"
                onClick={() => void handleCopyQuote()}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white/85 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] cursor-pointer"
              >
                {copiedQuote ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F7E7B0]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Quote
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onSaveQuoteToMemories(quote.text, quote.theme)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white/85 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
                Open Card Studio
              </button>
            </div>
          </motion.div>

          {/* Personalized Name Poem */}
          <motion.div
            key={poem.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-obsidian flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-6"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
                {poem.title} · {poem.style}
              </p>

              <div className="mt-5 space-y-2.5 text-base italic leading-relaxed text-white/88 sm:text-lg">
                {poem.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onShufflePoem}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-white/[0.04] px-3.5 text-xs font-medium text-white/85 transition-colors hover:border-[#F7E7B0] hover:text-[#F7E7B0] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Another Poem
              </button>

              <button
                type="button"
                onClick={() => void handleDownloadKeepsake()}
                disabled={downloading}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white/85 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] disabled:opacity-60 cursor-pointer"
              >
                {savedCard ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F7E7B0]" />
                    Card Saved
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" />
                    {downloading ? 'Saving...' : 'Save Keepsake Card'}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <MagneticButton onClick={onNext} className="w-full sm:w-auto">
            <span>AI, ROBOTICS &amp; QUIZ</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </MagneticButton>

          <MagneticButton variant="ghost" onClick={onCelebrateBurst} className="w-full sm:w-auto">
            <Sparkles className="h-4 w-4" />
            <span>LAUNCH FIREWORKS</span>
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
