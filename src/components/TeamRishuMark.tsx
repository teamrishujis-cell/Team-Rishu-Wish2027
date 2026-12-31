import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface TeamRishuMarkProps {
  playKey?: number;
}

export default function TeamRishuMark({ playKey = 0 }: TeamRishuMarkProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<SVGRectElement | null>(null);
  const nibRef = useRef<SVGGElement | null>(null);
  const underlineRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rect = rectRef.current;
    const nib = nibRef.current;
    const underline = underlineRef.current;
    if (!rect || !underline) return;

    const length = underline.getTotalLength();

    if (prefersReduced) {
      rect.setAttribute('width', '620');
      underline.style.strokeDasharray = `${length}`;
      underline.style.strokeDashoffset = '0';
      if (nib) nib.style.opacity = '0';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(rect, { attr: { width: 0 } });
      gsap.set(underline, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 1,
      });
      if (nib) {
        gsap.set(nib, { x: 75, y: 112, opacity: 0 });
      }

      const tl = gsap.timeline({ delay: 0.3 });

      if (nib) {
        tl.to(nib, { opacity: 1, duration: 0.18, ease: 'power2.out' });
      }

      tl.to(
        rect,
        {
          attr: { width: 620 },
          duration: 2.2,
          ease: 'power2.inOut',
        },
        0.3
      );

      if (nib) {
        tl.to(
          nib,
          {
            keyframes: [
              { x: 150, y: 80, duration: 0.44 },
              { x: 235, y: 118, duration: 0.44 },
              { x: 335, y: 88, duration: 0.44 },
              { x: 430, y: 114, duration: 0.44 },
              { x: 525, y: 92, duration: 0.44 },
            ],
            ease: 'sine.inOut',
          },
          0.3
        );
        tl.to(nib, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 2.4);
      }

      tl.to(
        underline,
        {
          strokeDashoffset: 0,
          duration: 1.05,
          ease: 'power3.inOut',
        },
        1.8
      );
    }, containerRef);

    return () => ctx.revert();
  }, [playKey]);

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-[520px] select-none">
      <svg
        viewBox="0 0 620 195"
        role="img"
        aria-label="Team Rishu"
        className="h-auto w-full overflow-visible drop-shadow-[0_0_24px_rgba(212,175,55,0.34)]"
      >
        <defs>
          <linearGradient id="teamRishuGoldInk" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E7B22" />
            <stop offset="28%" stopColor="#D4AF37" />
            <stop offset="52%" stopColor="#FFF6D1" />
            <stop offset="76%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#F7E7B0" />
          </linearGradient>

          <radialGradient id="teamNibGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="40%" stopColor="#F7E7B0" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>

          <clipPath id="teamRishuRevealClip">
            <rect ref={rectRef} x="0" y="0" width="0" height="195" />
          </clipPath>
        </defs>

        <text
          x="310"
          y="124"
          textAnchor="middle"
          className="font-script"
          style={{ fontSize: '108px' }}
          fill="rgba(212,175,55,0.06)"
        >
          Team Rishu
        </text>

        <g clipPath="url(#teamRishuRevealClip)">
          <text
            x="310"
            y="124"
            textAnchor="middle"
            className="font-script"
            style={{ fontSize: '108px' }}
            fill="url(#teamRishuGoldInk)"
            stroke="rgba(255, 246, 209, 0.32)"
            strokeWidth="0.6"
          >
            Team Rishu
          </text>
        </g>

        <path
          ref={underlineRef}
          d="M 88 156 C 195 170, 395 138, 534 150"
          fill="none"
          stroke="url(#teamRishuGoldInk)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        <g ref={nibRef} opacity="0" style={{ pointerEvents: 'none' }}>
          <circle r="18" fill="url(#teamNibGlow)" />
          <circle r="2.6" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
}
