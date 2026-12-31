import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, RotateCcw, Share2, User, UserPlus } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import TeamRishuMark from '../TeamRishuMark';
import { assetUrl } from '../../lib/assets';

const FINALE_BG = assetUrl('/src/assets/images/obsidian_gold_aurora_1798739967588.jpg');

interface FinaleSlideProps {
  name: string;
  onShare: () => void;
  onCreateAnother: () => void;
  onReplayCelebration: () => void;
}

export default function FinaleSlide({
  name,
  onShare,
  onCreateAnother,
  onReplayCelebration,
}: FinaleSlideProps) {
  const [markKey, setMarkKey] = useState(0);

  return (
    <section className="relative flex min-h-dvh w-full items-center justify-center overflow-y-auto bg-[#050505] px-5 py-24 sm:px-8">
      <img
        src={FINALE_BG}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 h-full w-full scale-x-[-1] object-cover opacity-48"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,rgba(5,5,5,0.78)_62%,rgba(5,5,5,0.96)_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        <h2 className="font-display text-gold-metallic text-3xl font-bold tracking-[0.18em] drop-shadow-[0_0_24px_rgba(212,175,55,0.28)] sm:text-5xl md:text-6xl">
          ABOUT &amp; FINALE
        </h2>

        {/* Two-column About Team Rishu & About Rishu */}
        <div className="mt-6 grid w-full grid-cols-1 gap-5 text-left md:grid-cols-2">
          <div className="glass-obsidian rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F7E7B0]">
                <Cpu className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#D4AF37]">
                  OUR COLLECTIVE
                </p>
                <h3 className="font-display text-xl font-semibold text-white">
                  About Team Rishu
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Team Rishu brings together curiosity, creative technology, and thoughtful design under the vision of Swarnim Inotecs. We explore AI, robotics, and interactive web experiences crafted to inform, inspire, and leave a lasting impression for everyone.
            </p>
          </div>

          <div className="glass-obsidian rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F7E7B0]">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#D4AF37]">
                  CREATOR NOTE
                </p>
                <h3 className="font-display text-xl font-semibold text-white">
                  About Rishu
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Passionate about technology, design, and meaningful storytelling, Rishu built this New Year 2027 digital edition to turn a simple greeting into a thoughtful, interactive keepsake — welcoming everyone into a brighter, smarter tomorrow.
            </p>
          </div>
        </div>

        {/* Grand Ending Calligraphic Reveal */}
        <div className="mt-9 w-full">
          <p className="font-display text-balance text-base font-medium tracking-[0.14em] text-white/80 sm:text-xl">
            THE FUTURE IS NOT SOMETHING WE WAIT FOR.
          </p>
          <h2 className="font-display text-gold-metallic text-balance mt-2 text-2xl font-bold tracking-[0.1em] sm:text-4xl">
            IT IS SOMETHING WE CREATE.
          </h2>
        </div>

        <div className="my-5 w-full">
          <TeamRishuMark playKey={markKey} />
        </div>

        <p className="font-display text-sm font-semibold tracking-[0.24em] text-white sm:text-base">
          SWARNIM INOTECS PRIVATE LIMITED
        </p>
        <p className="mt-1 text-xs font-medium tracking-[0.22em] text-[#D4AF37]">
          AI · ROBOTICS · INNOVATION · 2027
        </p>

        <p className="mt-4 max-w-lg text-sm text-white/65">
          Dedicated with warm wishes to <span className="text-[#F7E7B0]">{name}</span> and to everyone stepping into 2027.
        </p>

        <div className="mt-7 flex w-full max-w-lg flex-col items-center justify-center gap-3.5 sm:flex-row">
          <MagneticButton onClick={onShare} className="w-full sm:w-auto">
            <Share2 className="h-4 w-4" />
            <span>SHARE THIS MOMENT</span>
          </MagneticButton>

          <MagneticButton variant="ghost" onClick={onCreateAnother} className="w-full sm:w-auto">
            <UserPlus className="h-4 w-4" />
            <span>PERSONALISE ANOTHER</span>
          </MagneticButton>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => setMarkKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-white/45 transition-colors hover:text-[#F7E7B0] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>REPLAY TEAM RISHU</span>
          </button>

          <button
            type="button"
            onClick={onReplayCelebration}
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-white/45 transition-colors hover:text-[#F7E7B0] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>REPLAY 2027</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
