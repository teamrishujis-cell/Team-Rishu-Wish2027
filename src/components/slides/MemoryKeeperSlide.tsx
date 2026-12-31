import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  ImagePlus,
  RefreshCw,
  Share2,
  X,
} from 'lucide-react';
import MagneticButton from '../MagneticButton';
import {
  CARD_THEMES,
  copyGreetingCardImage,
  downloadGreetingCardPng,
  renderGreetingCard,
  shareGreetingCardAnywhere,
  type CardThemeId,
} from '../../lib/cardRenderer';
import { compressImageToDataUrl } from '../../lib/memories';
import type { PersonalQuote } from '../../lib/quotes';
import { buildQuoteShareMessage } from '../../lib/share';

interface MemoryKeeperSlideProps {
  defaultName: string;
  quote: PersonalQuote;
  onNameChange: (nextName: string) => void;
  onShuffleQuote: () => void;
  onNext: () => void;
}

export default function MemoryKeeperSlide({
  defaultName,
  quote,
  onNameChange,
  onShuffleQuote,
  onNext,
}: MemoryKeeperSlideProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [cardName, setCardName] = useState(defaultName);
  const [theme, setTheme] = useState<CardThemeId>('obsidian');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState<'share' | 'download' | 'copy' | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setCardName(defaultName);
  }, [defaultName]);

  // Live render greeting card onto high-res Canvas whenever name, quote, theme, or photo updates
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    void renderGreetingCard(canvas, {
      name: cardName || 'Friend',
      quote: quote.text,
      quoteTheme: quote.theme,
      theme,
      photoDataUrl,
    });
  }, [cardName, photoDataUrl, quote.text, quote.theme, theme]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const dataUrl = await compressImageToDataUrl(file, 600);
      setPhotoDataUrl(dataUrl);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const cardOptions = {
    name: cardName || 'Friend',
    quote: quote.text,
    quoteTheme: quote.theme,
    theme,
    photoDataUrl,
  };

  const handleShareCard = async () => {
    setBusy('share');
    setFeedback(null);
    setErrorMsg(null);
    const result = await shareGreetingCardAnywhere(cardOptions);
    setBusy(null);
    if (result === 'shared-image') {
      setFeedback('Greeting card shared.');
    } else if (result === 'downloaded') {
      setFeedback('High-res card downloaded — ready to share on WhatsApp, Instagram, or anywhere.');
    }
  };

  const handleDownload = async () => {
    setBusy('download');
    setFeedback(null);
    const ok = await downloadGreetingCardPng(cardOptions);
    setBusy(null);
    if (ok) {
      setFeedback('PNG greeting card saved.');
    }
  };

  const handleCopyImage = async () => {
    setBusy('copy');
    setFeedback(null);
    const ok = await copyGreetingCardImage(cardOptions);
    setBusy(null);
    if (ok) {
      setFeedback('Card image copied to clipboard.');
    } else {
      setFeedback('Use Download PNG or Share Card on this browser.');
    }
  };

  const whatsAppTextUrl = `https://wa.me/?text=${encodeURIComponent(
    buildQuoteShareMessage(cardName || 'Friend', quote)
  )}`;

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-[#050505] px-5 py-24 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(212,175,55,0.12)_0%,transparent_58%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-5xl"
      >
        <div className="text-center lg:text-left">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D4AF37]">
            PERSONALISED GREETING CARD STUDIO
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Shareable 2027 Card
          </h2>
        </div>

        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Crisp Live Visual Greeting Card Preview */}
          <div className="flex flex-col items-center lg:col-span-6">
            <div className="relative w-full max-w-[390px] overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#050505] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9),0_0_50px_-15px_rgba(212,175,55,0.22)]">
              <canvas
                ref={canvasRef}
                aria-label={`New Year 2027 greeting card for ${cardName || 'Friend'}`}
                className="block aspect-[4/5] h-auto w-full"
              />
            </div>
          </div>

          {/* Right: Clean Instant Styling & Share Controls */}
          <div className="glass-obsidian flex flex-col gap-5 rounded-3xl p-6 sm:p-8 lg:col-span-6">
            {/* Name */}
            <div>
              <label
                htmlFor="card-name-input"
                className="block text-xs font-medium tracking-[0.14em] text-[#F7E7B0]"
              >
                Name on Card
              </label>
              <input
                id="card-name-input"
                type="text"
                maxLength={40}
                value={cardName}
                onChange={(e) => {
                  setCardName(e.target.value);
                  onNameChange(e.target.value);
                }}
                placeholder="Enter name..."
                className="font-display mt-2 w-full rounded-xl border border-white/15 bg-[#050505]/70 px-4 py-3 text-lg font-medium text-white placeholder:text-white/30 focus:border-[#F7E7B0] focus:outline-none"
              />
            </div>

            {/* Quote Preview + One-Tap Shuffle */}
            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#050505]/55 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium tracking-[0.16em] text-[#D4AF37]">
                  Quote · {quote.theme}
                </span>
                <button
                  type="button"
                  onClick={onShuffleQuote}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#F7E7B0] transition-colors hover:border-[#F7E7B0] hover:bg-[#D4AF37]/15 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" />
                  New Quote
                </button>
              </div>
              <p className="mt-2.5 text-sm italic leading-relaxed text-white/82">
                &ldquo;{quote.text}&rdquo;
              </p>
            </div>

            {/* 3 Luxury Card Themes */}
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#F7E7B0]">
                Card Style
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                {CARD_THEMES.map((t) => {
                  const active = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTheme(t.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition-all cursor-pointer ${
                        active
                          ? 'border-[#F7E7B0] bg-[#D4AF37]/15'
                          : 'border-white/12 bg-white/[0.03] hover:border-[#D4AF37]/45'
                      }`}
                    >
                      <span
                        className="block h-7 w-full rounded-lg border border-white/15"
                        style={{ background: t.swatch }}
                      />
                      <span className="text-[11px] font-medium text-white/85 whitespace-nowrap">
                        {t.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Photo Uploader on Card */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
                id="card-photo-input"
              />
              {photoDataUrl ? (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/30 bg-[#050505]/60 px-3.5 py-2.5">
                  <div className="flex items-center gap-3">
                    <img
                      src={photoDataUrl}
                      alt="Selected card portrait"
                      className="h-10 w-10 rounded-full border border-[#F7E7B0]/60 object-cover"
                    />
                    <span className="text-xs font-medium text-[#F7E7B0]">
                      Photo added to card
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoDataUrl(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    aria-label="Remove photo from card"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="card-photo-input"
                  className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[#D4AF37]/40 bg-[#050505]/45 px-4 text-xs font-medium text-white/80 transition-colors hover:border-[#F7E7B0] hover:text-[#F7E7B0]"
                >
                  <ImagePlus className="h-4 w-4" />
                  <span>Add Your Photo on Card (Optional)</span>
                </label>
              )}
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-[#F7E7B0]" role="alert">
                {errorMsg}
              </p>
            )}
            {feedback && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#F7E7B0]" role="status">
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>{feedback}</span>
              </p>
            )}

            {/* Instant Share Anywhere Controls */}
            <div className="flex flex-col gap-2.5 pt-1">
              <MagneticButton
                onClick={() => void handleShareCard()}
                disabled={busy !== null}
                className="w-full"
              >
                <Share2 className="h-4 w-4" />
                <span>
                  {busy === 'share' ? 'PREPARING CARD...' : 'SHARE GREETING CARD'}
                </span>
              </MagneticButton>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => void handleDownload()}
                  disabled={busy !== null}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#D4AF37]/35 bg-white/[0.04] px-2 text-xs font-medium text-[#F7E7B0] transition-colors hover:border-[#F7E7B0] hover:bg-[#D4AF37]/15 disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>PNG</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopyImage()}
                  disabled={busy !== null}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-2 text-xs font-medium text-white/85 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] disabled:opacity-60 whitespace-nowrap cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                  <span>Copy</span>
                </button>

                <a
                  href={whatsAppTextUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-2 text-xs font-medium text-white/85 transition-colors hover:border-[#D4AF37]/50 hover:text-[#F7E7B0] whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 font-display text-base font-bold tracking-[0.16em] transition-transform duration-200 hover:scale-[1.03] sm:text-lg cursor-pointer"
              >
                <span className="text-gold-metallic drop-shadow-[0_0_16px_rgba(212,175,55,0.3)]">
                  ABOUT &amp; FINALE
                </span>
                <ArrowRight className="h-5 w-5 text-[#F7E7B0]" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
