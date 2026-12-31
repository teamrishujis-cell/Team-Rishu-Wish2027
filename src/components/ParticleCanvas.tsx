import { useEffect, useRef } from 'react';
import { cinematicAudio } from '../lib/audio';

export type SceneMode =
  | 'intro'
  | 'director'
  | 'portal'
  | 'countdown'
  | 'celebration'
  | 'techfun'
  | 'memories'
  | 'finale';

interface ParticleCanvasProps {
  mode: SceneMode;
  burstKey?: number;
  interactiveBursts?: boolean;
}

interface StarParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  hue: 'gold' | 'champagne' | 'white';
}

interface FireworkSpark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  wobble: number;
  wobbleSpeed: number;
  color: string;
  alpha: number;
}

interface EnergyWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

const GOLD_COLORS = ['#F7E7B0', '#D4AF37', '#FFE9A3', '#FFFFFF', '#E6BE4E', '#C99E2C'];

export default function ParticleCanvas({
  mode,
  burstKey = 0,
  interactiveBursts = false,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<SceneMode>(mode);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });
  const fireworksRef = useRef<FireworkSpark[]>([]);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const wavesRef = useRef<EnergyWave[]>([]);
  const spawnBurstRef = useRef<(x: number, y: number, intensity?: number) => void>(() => {});

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = width < 640 ? 60 : 120;
    const stars: StarParticle[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 0.8 + 0.2,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.24 + 0.06),
      size: Math.random() * 1.9 + 0.5,
      alpha: Math.random() * 0.65 + 0.15,
      twinkleSpeed: Math.random() * 0.025 + 0.008,
      twinklePhase: Math.random() * Math.PI * 2,
      hue: i % 5 === 0 ? 'white' : i % 2 === 0 ? 'champagne' : 'gold',
    }));

    const spawnBurst = (x: number, y: number, intensity = 1) => {
      if (prefersReduced) return;
      const count = Math.floor((width < 640 ? 38 : 68) * intensity);
      const primaryColor = GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (Math.random() * 4.8 + 1.8) * (0.85 + intensity * 0.25);
        fireworksRef.current.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 0.8,
          life: 0,
          maxLife: Math.floor(Math.random() * 42 + 48),
          size: Math.random() * 2.4 + 0.9,
          color: i % 3 === 0 ? primaryColor : GOLD_COLORS[i % GOLD_COLORS.length],
        });
      }
      wavesRef.current.push({
        x,
        y,
        radius: 12,
        maxRadius: 210 * intensity,
        alpha: 0.48,
        speed: 4.5,
      });
      cinematicAudio.playFireworkBurst();
    };

    const spawnConfetti = (count: number) => {
      if (prefersReduced) return;
      for (let i = 0; i < count; i++) {
        confettiRef.current.push({
          x: Math.random() * width,
          y: -20 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 1.6,
          vy: Math.random() * 1.9 + 1.2,
          w: Math.random() * 7 + 4,
          h: Math.random() * 3.5 + 2.5,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.06 + 0.02,
          color: GOLD_COLORS[Math.floor(Math.random() * GOLD_COLORS.length)],
          alpha: Math.random() * 0.75 + 0.25,
        });
      }
    };

    spawnBurstRef.current = (x, y, intensity = 1) => {
      spawnBurst(x, y, intensity);
      if (intensity >= 1.1) {
        spawnConfetti(width < 640 ? 22 : 42);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handlePointerLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let frame = 0;
    let lastAutoFirework = 0;

    const tick = (now: number) => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      const currentMode = modeRef.current;

      // Smooth cursor light
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      if (mouse.active && !prefersReduced) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        g.addColorStop(0, 'rgba(247, 231, 176, 0.09)');
        g.addColorStop(0.4, 'rgba(212, 175, 55, 0.035)');
        g.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - 260, mouse.y - 260, 520, 520);
      }

      // Draw ambient dust stars
      const speedMult = currentMode === 'countdown' ? 2.4 : currentMode === 'intro' ? 1.15 : 0.85;
      for (const s of stars) {
        if (!prefersReduced) {
          s.x += s.vx * s.z * speedMult;
          s.y += s.vy * s.z * speedMult;
          s.twinklePhase += s.twinkleSpeed;
          if (s.y < -8) {
            s.y = height + 8;
            s.x = Math.random() * width;
          }
          if (s.x < -8) s.x = width + 8;
          if (s.x > width + 8) s.x = -8;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(s.twinklePhase);
        const a = s.alpha * twinkle;
        ctx.fillStyle =
          s.hue === 'white'
            ? `rgba(255, 255, 255, ${a * 0.78})`
            : s.hue === 'champagne'
              ? `rgba(247, 231, 176, ${a})`
              : `rgba(212, 175, 55, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.z, 0, Math.PI * 2);
        ctx.fill();
      }

      // Periodic fireworks during celebration/finale/countdown
      const fireworkInterval =
        currentMode === 'celebration' ? 1700 : currentMode === 'finale' ? 2400 : currentMode === 'countdown' ? 1400 : 0;
      if (!prefersReduced && fireworkInterval > 0 && now - lastAutoFirework > fireworkInterval) {
        lastAutoFirework = now;
        const bx = width * (0.16 + Math.random() * 0.68);
        const by = height * (0.14 + Math.random() * 0.38);
        spawnBurst(bx, by, currentMode === 'celebration' ? 1.05 : 0.82);
        if (currentMode === 'celebration' && confettiRef.current.length < 70) {
          spawnConfetti(width < 640 ? 10 : 18);
        }
      }

      // Expanding golden energy waves
      for (let i = wavesRef.current.length - 1; i >= 0; i--) {
        const w = wavesRef.current[i];
        w.radius += w.speed;
        w.alpha *= 0.945;
        if (w.radius >= w.maxRadius || w.alpha < 0.01) {
          wavesRef.current.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(247, 231, 176, ${w.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Firework sparks with trails
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = fireworksRef.current.length - 1; i >= 0; i--) {
        const p = fireworksRef.current[i];
        p.prevX = p.x;
        p.prevY = p.y;
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + 0.048;
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        if (p.life >= p.maxLife) {
          fireworksRef.current.splice(i, 1);
          continue;
        }
        const progress = 1 - p.life / p.maxLife;
        ctx.globalAlpha = Math.max(0, progress);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.restore();

      // Golden confetti
      for (let i = confettiRef.current.length - 1; i >= 0; i--) {
        const c = confettiRef.current[i];
        c.wobble += c.wobbleSpeed;
        c.x += c.vx + Math.sin(c.wobble) * 0.65;
        c.y += c.vy;
        c.rot += c.vRot;
        if (c.y > height + 30) {
          confettiRef.current.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = c.alpha * Math.min(1, (height - c.y + 80) / 180);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      if (frame % 1 === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  // Trigger dramatic multi-burst salvo when burstKey increments
  useEffect(() => {
    if (!burstKey) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnBurstRef.current(w * 0.5, h * 0.42, 1.35);
    const t1 = window.setTimeout(() => spawnBurstRef.current(w * 0.25, h * 0.34, 1.1), 220);
    const t2 = window.setTimeout(() => spawnBurstRef.current(w * 0.75, h * 0.32, 1.1), 420);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [burstKey]);

  // Optional tap-anywhere fireworks during celebration / finale
  useEffect(() => {
    if (!interactiveBursts) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, [role="dialog"]')) return;
      spawnBurstRef.current(e.clientX, e.clientY, 0.95);
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [interactiveBursts]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
