import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import { sanitizeRecipientName } from '../../lib/share';
import { assetUrl } from '../../lib/assets';

const PORTAL_BG = assetUrl('/src/assets/images/golden_light_prism_1798739967855.jpg');

interface PortalSlideProps {
  initialName?: string;
  onSubmitName: (name: string) => void;
}

export default function PortalSlide({ initialName = '', onSubmitName }: PortalSlideProps) {
  const [value, setValue] = useState(initialName);
  const [error, setError] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeRecipientName(value);
    if (!cleaned) {
      setError('Please enter your name to unlock your personalised 2027 edition.');
      inputRef.current?.focus();
      return;
    }
    setError('');
    onSubmitName(cleaned);
  };

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#050505] px-5 py-24 sm:px-8">
      <img
        src={PORTAL_BG}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/85 via-[#050505]/55 to-[#050505]/92"
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500 ${
          focused ? 'opacity-100' : 'opacity-50'
        } bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(212,175,55,0.03)_45%,transparent_72%)]`}
      />

      <motion.div
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="glass-obsidian relative z-20 w-full max-w-2xl rounded-3xl px-7 py-11 text-center sm:px-12 sm:py-14"
      >
        <p className="text-xs font-medium tracking-[0.26em] text-[#D4AF37]">
          SWARNIM INOTECS · 2027
        </p>

        <h2 className="font-display text-balance mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
          This moment is dedicated to you.
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
          A warm welcome to everyone. Enter your name below to experience a bespoke New Year greeting, curated quote, and poem crafted for you.
        </p>

        <div className="mx-auto my-8 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />

        <form onSubmit={handleSubmit} className="mx-auto max-w-md" noValidate>
          <label
            htmlFor="recipient-name"
            className="font-display block text-base font-medium tracking-[0.02em] text-[#F7E7B0] sm:text-lg"
          >
            Who are we welcoming into 2027?
          </label>

          <div className="relative mt-6">
            <input
              ref={inputRef}
              id="recipient-name"
              type="text"
              autoComplete="given-name"
              maxLength={48}
              value={value}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              placeholder="Enter your name..."
              className="font-display w-full border-0 border-b border-[#D4AF37]/45 bg-transparent px-3 py-4 text-center text-2xl font-medium tracking-[0.04em] text-white placeholder:text-white/30 transition-colors focus:border-[#F7E7B0] focus:outline-none sm:text-3xl"
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 left-1/2 h-[2px] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#F7E7B0] to-transparent transition-all duration-300 ${
                focused ? 'w-full opacity-100' : 'w-0 opacity-0'
              }`}
            />
          </div>

          {error ? (
            <p className="mt-3 text-xs font-medium text-[#F7E7B0]" role="alert">
              {error}
            </p>
          ) : (
            <p className="mt-3 text-xs text-white/45">
              Every visitor receives the same polished experience tailored to their name
            </p>
          )}

          <div className="mt-9 flex justify-center">
            <MagneticButton type="submit" className="w-full sm:w-auto">
              <span>REVEAL YOUR 2027 EDITION</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticButton>
          </div>
        </form>
      </motion.div>
    </section>
  );
}
