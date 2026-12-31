import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, RotateCcw } from 'lucide-react';
import MagneticButton from '../MagneticButton';
import { assetUrl } from '../../lib/assets';

const INTRO_BG = assetUrl('/src/assets/images/cosmic_gold_horizon_1798739969089.jpg');
const SWARNIM_LOGO = assetUrl('/assets/aistudio/WhatsApp_Image_2026-11-23_at_10.59.51_PM_d3bc2254.jpeg');

interface IntroSlideProps {
  onEnter: () => void;
  prefilledName?: string;
}

export default function IntroSlide({ onEnter, prefilledName }: IntroSlideProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const p1 = '.intro-phrase-1';
      const p2 = '.intro-phrase-2';
      const p3 = '.intro-phrase-3';
      const core = '.intro-core-glow';
      const finale = '.intro-brand-reveal';
      const cta = '.intro-cta-wrap';
      const bg = '.intro-bg-img';

      if (prefersReduced) {
        gsap.set([p1, p2, p3], { opacity: 0, display: 'none' });
        gsap.set([finale, cta], { opacity: 1, y: 0, scale: 1 });
        gsap.set(core, { opacity: 0.55, scale: 1 });
        gsap.set(bg, { opacity: 0.5, scale: 1 });
        return;
      }

      gsap.set([p1, p2, p3], { opacity: 0, y: 26, scale: 0.96, filter: 'blur(8px)' });
      gsap.set(finale, { opacity: 0, y: 30, scale: 0.94, filter: 'blur(10px)' });
      gsap.set(cta, { opacity: 0, y: 20 });
      gsap.set(core, { opacity: 0, scale: 0.2 });
      gsap.set(bg, { opacity: 0, scale: 1.12 });

      const tl = gsap.timeline();

      tl.to(core, { opacity: 0.72, scale: 1.05, duration: 1.9, ease: 'power2.out' }, 0.15)
        .to(bg, { opacity: 0.52, scale: 1.02, duration: 2.6, ease: 'power2.out' }, 0.25)

        .to(p1, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' }, 0.45)
        .to(p1, { opacity: 0, y: -20, scale: 1.04, filter: 'blur(8px)', duration: 0.48, ease: 'power2.in' }, 1.65)

        .to(p2, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' }, 2.05)
        .to(p2, { opacity: 0, y: -20, scale: 1.04, filter: 'blur(8px)', duration: 0.48, ease: 'power2.in' }, 3.25)

        .to(p3, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' }, 3.65)
        .to(p3, { opacity: 0, y: -20, scale: 1.04, filter: 'blur(8px)', duration: 0.48, ease: 'power2.in' }, 4.85)

        .to(core, { opacity: 0.9, scale: 1.35, duration: 1.3, ease: 'power3.out' }, 5.05)
        .to(finale, { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 1.05, ease: 'power3.out' }, 5.25)
        .to(cta, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, 5.75);
    }, stageRef);

    return () => ctx.revert();
  }, [replayKey]);

  return (
    <section
      ref={stageRef}
      key={replayKey}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#050505] px-6 py-24"
    >
      <img
        src={INTRO_BG}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="intro-bg-img pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/92 via-[#050505]/55 to-[#050505]/85"
      />

      <div
        aria-hidden="true"
        className="intro-core-glow pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,231,176,0.22)_0%,rgba(212,175,55,0.08)_38%,transparent_70%)] opacity-0"
      />
      <div
        aria-hidden="true"
        className="animate-ring-pulse pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] rounded-full border border-[#D4AF37]/25"
      />
      <div
        aria-hidden="true"
        className="animate-ring-pulse pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] rounded-full border border-[#F7E7B0]/12"
        style={{ animationDelay: '1.8s' }}
      />

      <div className="pointer-events-none relative z-20 flex w-full max-w-4xl flex-col items-center justify-center text-center">
        <p className="intro-phrase-1 font-display absolute text-2xl font-medium tracking-[0.26em] text-[#F7E7B0] sm:text-4xl md:text-5xl">
          ANOTHER CHAPTER.
        </p>
        <p className="intro-phrase-2 font-display absolute text-2xl font-medium tracking-[0.26em] text-white sm:text-4xl md:text-5xl">
          ANOTHER POSSIBILITY.
        </p>
        <p className="intro-phrase-3 font-display absolute text-2xl font-medium tracking-[0.26em] text-gold-metallic sm:text-4xl md:text-5xl">
          ANOTHER BEGINNING.
        </p>

        <div className="intro-brand-reveal pointer-events-auto flex flex-col items-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-white p-1.5 shadow-[0_14px_45px_-12px_rgba(212,175,55,0.5)] sm:h-24 sm:w-24">
            <img
              src={SWARNIM_LOGO}
              alt="Swarnim Inotecs official logo"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.28em] text-[#F7E7B0]/85 sm:text-sm">
            <span>SWARNIM INOTECS</span>
            <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
            <span className="text-white/75">AI &amp; ROBOTICS</span>
            <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
            <span className="text-white/65">PRESENTS</span>
          </div>

          <div className="my-5 h-px w-28 bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

          <h1 className="font-futuristic text-balance text-3xl font-bold leading-[1.12] tracking-[0.08em] text-white sm:text-5xl md:text-6xl">
            <span className="block">THE NEW YEAR</span>
            <span className="text-gold-metallic mt-2 block text-4xl sm:text-6xl md:text-7xl">
              EXPERIENCE 2027
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/78 sm:text-base">
            A warm welcome to <span className="text-[#F7E7B0]">everyone</span> — celebrating curiosity, excellence, and the future we build together.
          </p>

          {prefilledName && (
            <p className="mt-4 text-sm tracking-[0.06em] text-[#F7E7B0]/95">
              Personalised edition prepared for{' '}
              <span className="font-semibold text-white">{prefilledName}</span>
            </p>
          )}

          <p className="mt-5 text-xs tracking-[0.26em] text-[#D4AF37]/90 sm:text-sm">
            TEAM RISHU
          </p>
        </div>

        <div className="intro-cta-wrap pointer-events-auto mt-9 flex flex-col items-center gap-4">
          <MagneticButton onClick={onEnter}>
            <span>ENTER THE EXPERIENCE</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 text-xs tracking-[0.16em] text-white/45 transition-colors hover:text-[#F7E7B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>REPLAY INTRO</span>
          </button>
        </div>
      </div>
    </section>
  );
}
