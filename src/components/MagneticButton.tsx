import { useRef, useState } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'gold' | 'ghost';
  magneticStrength?: number;
}

export default function MagneticButton({
  children,
  variant = 'gold',
  magneticStrength = 0.22,
  className = '',
  onClick,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, dx * magneticStrength)),
      y: Math.max(-8, Math.min(8, dy * magneticStrength)),
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClasses =
    variant === 'gold'
      ? 'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gold-metallic px-8 py-3.5 text-sm font-semibold tracking-[0.14em] text-[#050505] shadow-[0_12px_40px_-8px_rgba(212,175,55,0.55)] transition-shadow duration-200 hover:shadow-[0_18px_50px_-6px_rgba(247,231,176,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] whitespace-nowrap shrink-0 cursor-pointer'
      : 'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#D4AF37]/45 bg-[#111318]/65 px-7 py-3.5 text-sm font-medium tracking-[0.12em] text-[#F7E7B0] backdrop-blur-md transition-colors duration-200 hover:border-[#F7E7B0] hover:bg-[#D4AF37]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7E7B0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 110ms ease-out',
      }}
      className={`${baseClasses} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="animate-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent -translate-x-[180%]"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}
