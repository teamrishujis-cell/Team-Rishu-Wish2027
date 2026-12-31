import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Pause, Play, Volume2 } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import { assetUrl } from '../../lib/assets';

const DIRECTOR_PHOTO = assetUrl('/src/assets/images/swarnim_sir_hd_1798742633985.jpg');
const SWARNIM_LOGO = assetUrl('/assets/aistudio/WhatsApp_Image_2026-11-23_at_10.59.51_PM_d3bc2254.jpeg');
const BACKDROP = assetUrl('/src/assets/images/golden_light_prism_1798739967855.jpg');

const DIRECTOR_MESSAGE =
  'A very warm and prosperous New Year 2027 to everyone. As we step into a new chapter defined by innovation, artificial intelligence, and boundless human potential, let us remain anchored in curiosity, discipline, and kindness. At Swarnim Inotecs and Jeewan International School, Motihari, our vision has always been simple — to empower minds with future-ready knowledge while preserving timeless values. May 2027 bring good health, purposeful growth, and proud accomplishments to every home. Wishing you and your loved ones a remarkable year ahead.';

interface DirectorSlideProps {
  onNext: () => void;
}

export default function DirectorSlide({ onNext }: DirectorSlideProps) {
  const [speaking, setSpeaking] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleListen = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceNote('Audio narration is not supported on this browser.');
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    try {
      setVoiceNote(null);
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `From the desk of Honourable Director Swarnim Shrivastava, Founder of Swarnim Inotecs, and Managing Director and Co-Founder at Jeewan International School, Motihari. ${DIRECTOR_MESSAGE}`
      );
      utterance.rate = 0.94;
      utterance.pitch = 0.98;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => {
        setSpeaking(false);
        setVoiceNote('Could not start audio playback on this device.');
      };
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeaking(false);
      setVoiceNote('Audio narration is unavailable right now.');
    }
  };

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-[#050505] px-5 py-24 sm:px-8">
      <img
        src={BACKDROP}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#050505]/86 via-[#050505]/62 to-[#050505]/94"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-5xl"
      >
        <div className="mb-6 text-center">
          <p className="font-script text-gold-metallic text-5xl leading-tight sm:text-6xl md:text-7xl drop-shadow-[0_0_24px_rgba(212,175,55,0.28)]">
            Thank You, Swarnim Sir
          </p>
          <div className="mx-auto mt-2 h-px w-36 bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />
        </div>

        <div className="glass-obsidian grid w-full grid-cols-1 items-stretch gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Executive Portrait Card */}
        <div className="flex flex-col items-center justify-between lg:col-span-5">
          <div className="relative w-full overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0b0c10] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
            <img
              src={DIRECTOR_PHOTO}
              alt="Honourable Director Swarnim Shrivastava"
              referrerPolicy="no-referrer"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505]/92 via-[#050505]/45 to-transparent"
            />
            <div className="absolute right-3.5 top-3.5 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/40 bg-white p-1 shadow-lg">
              <img
                src={SWARNIM_LOGO}
                alt="Swarnim Inotecs emblem"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-lg font-semibold text-white">
                Swarnim Shrivastava
              </p>
              <p className="mt-0.5 text-xs tracking-[0.06em] text-[#F7E7B0]/90">
                Founder, Swarnim Inotecs
              </p>
            </div>
          </div>
        </div>

        {/* Right: Message & Listen From His Desk */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-medium tracking-[0.26em] text-[#D4AF37]">
            FROM THE DESK OF THE HONOURABLE DIRECTOR
          </p>

          <h2 className="font-display mt-3 text-balance text-2xl font-bold leading-tight text-white sm:text-4xl">
            Swarnim Shrivastava
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-[#F7E7B0]/85">
            Founder, Swarnim Inotecs · Managing Director &amp; Co-Founder, Jeewan International School (Motihari)
          </p>

          <div className="my-6 h-px w-24 bg-gradient-to-r from-[#D4AF37]/80 to-transparent" />

          <blockquote className="space-y-4 text-sm leading-[1.82] text-white/84 sm:text-base">
            <p>&ldquo;{DIRECTOR_MESSAGE}&rdquo;</p>
          </blockquote>

          {/* Audio Narration Control: Listen from His Desk */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleToggleListen}
              aria-pressed={speaking}
              className="inline-flex h-12 items-center gap-3 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-5 text-sm font-medium text-[#F7E7B0] transition-colors hover:border-[#F7E7B0] hover:bg-[#D4AF37]/25 cursor-pointer"
            >
              {speaking ? (
                <Pause className="h-4 w-4 shrink-0" />
              ) : (
                <Play className="h-4 w-4 shrink-0" />
              )}
              <span>{speaking ? 'Pause Address' : 'Listen from His Desk'}</span>
              {speaking ? (
                <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                  <span className="h-2 w-0.5 animate-pulse rounded-full bg-[#F7E7B0]" />
                  <span className="h-3.5 w-0.5 animate-pulse rounded-full bg-[#F7E7B0]" style={{ animationDelay: '150ms' }} />
                  <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-[#F7E7B0]" style={{ animationDelay: '300ms' }} />
                </span>
              ) : (
                <Volume2 className="h-4 w-4 shrink-0 opacity-75" />
              )}
            </button>

            <MagneticButton onClick={onNext}>
              <span>CONTINUE</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>
          </div>

          {voiceNote && (
            <p className="mt-3 text-xs text-white/55" role="status">
              {voiceNote}
            </p>
          )}
        </div>
        </div>
      </motion.div>
    </section>
  );
}
