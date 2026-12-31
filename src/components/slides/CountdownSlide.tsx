import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { cinematicAudio } from '../../lib/audio';
import { assetUrl } from '../../lib/assets';

const COUNTDOWN_BG = assetUrl('/src/assets/images/cosmic_gold_horizon_1798739969089.jpg');

interface CountdownSlideProps {
  name: string;
  onComplete: () => void;
  onBurst: () => void;
}

export default function CountdownSlide({
  name,
  onComplete,
  onBurst,
}: CountdownSlideProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'dedication' | '2026' | '2027'>('dedication');
  const displayName = name.toUpperCase();

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('2027');
      const doneTimer = window.setTimeout(onComplete, 2200);
      return () => window.clearTimeout(doneTimer);
    }

    const t1 = window.setTimeout(() => {
      setPhase('2026');
      cinematicAudio.playChime(392.0, 0.25);
    }, 2600);

    const t2 = window.setTimeout(() => {
      setPhase('2027');
      onBurst();
      cinematicAudio.playChime(587.33, 0.55);
    }, 4300);

    const t3 = window.setTimeout(() => {
      onComplete();
    }, 7600);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onBurst, onComplete]);

  useEffect(() => {
    if (!stageRef.current) return;
    const ctx = gsap.context(() => {
      if (phase === 'dedication') {
        gsap.fromTo(
          '.cd-dedication-1',
          { opacity: 0, y: 24, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out' }
        );
        gsap.fromTo(
          '.cd-dedication-2',
          { opacity: 0, y: 28, scale: 0.94, filter: 'blur(8px)' },
          { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.9, delay: 0.55, ease: 'power3.out' }
        );
      } else if (phase === '2026') {
        gsap.fromTo(
          '.cd-year-2026',
          { opacity: 0, scale: 0.65, rotateX: 28, filter: 'blur(10px)' },
          { opacity: 1, scale: 1, rotateX: 0, filter: 'blur(0px)', duration: 0.7, ease: 'expo.out' }
        );
        gsap.to('.cd-year-2026', {
          scale: 1.18,
          opacity: 0.15,
          filter: 'blur(12px)',
          duration: 0.45,
          delay: 1.25,
          ease: 'power2.in',
        });
      } else if (phase === '2027') {
        gsap.fromTo(
          '.cd-shockwave',
          { scale: 0.2, opacity: 0.95 },
          { scale: 3.2, opacity: 0, duration: 1.35, ease: 'power3.out' }
        );
        gsap.fromTo(
          '.cd-year-2027',
          { opacity: 0, scale: 1.55, rotateX: -24, filter: 'blur(14px)' },
          { opacity: 1, scale: 1, rotateX: 0, filter: 'blur(0px)', duration: 0.95, ease: 'expo.out' }
        );
        gsap.fromTo(
          '.cd-sub-2027',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, delay: 0.5, ease: 'power3.out' }
        );
      }
    }, stageRef);
    return () => ctx.revert();
  }, [phase]);

  return (
    <section
      ref={stageRef}
      className="perspective-stage relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#050505] px-6 py-24"
    >
      <img
        src={COUNTDOWN_BG}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,rgba(5,5,5,0.72)_58%,rgba(5,5,5,0.96)_100%)]"
      />

      {/* Horizontal Light Streaks during 2027 transition */}
      {phase === '2027' && (
        <>
          <div
            aria-hidden="true"
            className="cd-shockwave pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F7E7B0]/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#F7E7B0]/55 to-transparent"
          />
        </>
      )}

      <div className="relative z-20 flex w-full max-w-5xl flex-col items-center text-center">
        {phase === 'dedication' && (
          <div className="flex flex-col items-center">
            <p className="cd-dedication-1 font-display text-xl tracking-[0.26em] text-white/80 sm:text-3xl">
              THIS NEW YEAR...
            </p>
            <h2 className="cd-dedication-2 font-display text-balance mt-5 text-3xl font-bold leading-tight tracking-[0.06em] text-white sm:text-5xl md:text-6xl">
              IS ALL ABOUT YOU,{' '}
              <span className="text-gold-metallic block sm:inline">{displayName}.</span>
            </h2>
          </div>
        )}

        {phase === '2026' && (
          <div className="flex flex-col items-center">
            <p className="mb-4 text-xs tracking-[0.34em] text-white/50 sm:text-sm">
              LEAVING BEHIND
            </p>
            <div className="cd-year-2026 font-futuristic tabular-nums text-[clamp(4.5rem,18vw,13rem)] font-extrabold leading-none tracking-[0.06em] text-white/65">
              2026
            </div>
          </div>
        )}

        {phase === '2027' && (
          <div className="flex flex-col items-center">
            <div className="cd-sub-2027 mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.32em] text-[#F7E7B0] sm:text-sm">
              <span className="text-white/45 line-through">2026</span>
              <span aria-hidden="true">→</span>
              <span>WELCOME TO</span>
            </div>
            <div className="cd-year-2027 font-futuristic text-3d-gold text-gold-metallic tabular-nums text-[clamp(4.8rem,20vw,14rem)] font-extrabold leading-none tracking-[0.06em]">
              2027
            </div>
            <p className="cd-sub-2027 font-display mt-6 text-lg tracking-[0.22em] text-white/90 sm:text-2xl">
              HAPPY NEW YEAR, {displayName}
            </p>
          </div>
        )}
      </div>

      {/* Let user advance early if desired */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-20 right-6 z-30 inline-flex items-center gap-1.5 text-xs tracking-[0.18em] text-white/40 transition-colors hover:text-[#F7E7B0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] sm:bottom-8 cursor-pointer"
      >
        <span>CONTINUE</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </section>
  );
}
