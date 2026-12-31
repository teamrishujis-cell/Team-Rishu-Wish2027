import { assetUrl } from './assets';

export type CardThemeId = 'obsidian' | 'champagne' | 'starlight';

export interface CardThemeMeta {
  id: CardThemeId;
  label: string;
  swatch: string;
}

export const CARD_THEMES: CardThemeMeta[] = [
  { id: 'obsidian', label: 'Obsidian Gold', swatch: 'linear-gradient(135deg,#050505 0%,#3a2c10 55%,#D4AF37 100%)' },
  { id: 'champagne', label: 'Royal Champagne', swatch: 'linear-gradient(135deg,#1d1914 0%,#4f3e22 50%,#F7E7B0 100%)' },
  { id: 'starlight', label: 'Starlight Tech', swatch: 'linear-gradient(135deg,#070b14 0%,#16243a 55%,#D4AF37 100%)' },
];

export interface GreetingCardOptions {
  name: string;
  quote: string;
  quoteTheme?: string;
  theme: CardThemeId;
  photoDataUrl?: string | null;
}

const SWARNIM_LOGO_URL = assetUrl('/assets/aistudio/WhatsApp_Image_2026-11-23_at_10.59.51_PM_d3bc2254.jpeg');

const imageCache = new Map<string, HTMLImageElement | null>();

function loadCachedImage(src: string): Promise<HTMLImageElement | null> {
  if (imageCache.has(src)) {
    return Promise.resolve(imageCache.get(src) ?? null);
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imageCache.set(src, img);
      resolve(img);
    };
    img.onerror = () => {
      imageCache.set(src, null);
      resolve(null);
    };
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export async function renderGreetingCard(
  canvas: HTMLCanvasElement,
  opts: GreetingCardOptions
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // continue with available fonts
    }
  }

  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const displayName = (opts.name || 'Friend').trim().slice(0, 40) || 'Friend';
  const rand = seededRandom(2027);

  // 1. Background by theme
  const bg = ctx.createRadialGradient(width / 2, height * 0.28, 60, width / 2, height / 2, 980);
  if (opts.theme === 'champagne') {
    bg.addColorStop(0, '#3a2d18');
    bg.addColorStop(0.45, '#19140f');
    bg.addColorStop(1, '#090807');
  } else if (opts.theme === 'starlight') {
    bg.addColorStop(0, '#172338');
    bg.addColorStop(0.48, '#0b101b');
    bg.addColorStop(1, '#04060b');
  } else {
    bg.addColorStop(0, '#271f10');
    bg.addColorStop(0.45, '#0c0b09');
    bg.addColorStop(1, '#050505');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // 2. Theme-specific decorative background geometry
  if (opts.theme === 'starlight') {
    // Golden neural constellation lines
    const nodes = Array.from({ length: 24 }, () => ({
      x: rand() * width,
      y: rand() * height,
    }));
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.14)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (Math.hypot(dx, dy) < 260) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }
    nodes.forEach((n) => {
      ctx.fillStyle = 'rgba(247, 231, 176, 0.45)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    // Graceful horizon arc & celebratory stardust burst
    ctx.save();
    ctx.beginPath();
    ctx.arc(width / 2, height * 1.02, 580, Math.PI * 1.1, Math.PI * 1.9);
    ctx.strokeStyle =
      opts.theme === 'champagne' ? 'rgba(247, 231, 176, 0.34)' : 'rgba(212, 175, 55, 0.28)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Subtle starburst rays from upper center
    const cx = width / 2;
    const cy = 285;
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI * 2 * i) / 16;
      const g = ctx.createLinearGradient(cx, cy, cx + Math.cos(a) * 240, cy + Math.sin(a) * 240);
      g.addColorStop(0, 'rgba(247, 231, 176, 0.14)');
      g.addColorStop(1, 'rgba(247, 231, 176, 0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 240, cy + Math.sin(a) * 240);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Fine drifting gold flecks
  for (let i = 0; i < 95; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const r = rand() * 2.2 + 0.5;
    const alpha = rand() * 0.52 + 0.1;
    ctx.fillStyle =
      i % 3 === 0 ? `rgba(255, 248, 220, ${alpha})` : `rgba(212, 175, 55, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Luxury double border + corner accents
  const goldGrad = ctx.createLinearGradient(120, 120, width - 120, height - 120);
  goldGrad.addColorStop(0, '#9E7B22');
  goldGrad.addColorStop(0.32, '#F7E7B0');
  goldGrad.addColorStop(0.65, '#D4AF37');
  goldGrad.addColorStop(1, '#F7E7B0');

  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 3;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  ctx.strokeStyle = 'rgba(247, 231, 176, 0.22)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(72, 72, width - 144, height - 144);

  // Corner diamonds
  const corners = [
    [52, 52],
    [width - 52, 52],
    [52, height - 52],
    [width - 52, height - 52],
  ];
  corners.forEach(([x, y]) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#F7E7B0';
    ctx.fillRect(-7, -7, 14, 14);
    ctx.restore();
  });

  // 4. Top official logo emblem & brand header
  const logoImg = await loadCachedImage(SWARNIM_LOGO_URL);
  if (logoImg) {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(width / 2 - 46, 102, 92, 92, 18);
    ctx.fill();
    ctx.clip();
    ctx.drawImage(logoImg, width / 2 - 41, 107, 82, 82);
    ctx.restore();
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F7E7B0';
  ctx.font = '600 21px "Space Grotesk", sans-serif';
  ctx.fillText('SWARNIM INOTECS', width / 2, 234);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
  ctx.font = '400 14px "Inter", sans-serif';
  ctx.fillText('AI  ·  ROBOTICS  ·  INNOVATION', width / 2, 260);

  // 5. Giant 2027 Display Header
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = '500 26px "Space Grotesk", sans-serif';
  ctx.fillText('HAPPY NEW YEAR', width / 2, 336);

  ctx.fillStyle = goldGrad;
  ctx.font = '800 148px "Orbitron", sans-serif';
  ctx.fillText('2027', width / 2, 476);

  // 6. Optional Visitor Photo Medallion
  let contentY = 540;
  if (opts.photoDataUrl) {
    const photoImg = await loadCachedImage(opts.photoDataUrl);
    if (photoImg) {
      const r = 92;
      const py = 594;
      ctx.save();
      ctx.beginPath();
      ctx.arc(width / 2, py, r + 6, 0, Math.PI * 2);
      ctx.strokeStyle = goldGrad;
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(width / 2, py, r, 0, Math.PI * 2);
      ctx.clip();

      // Cover crop centered
      const scale = Math.max((r * 2) / photoImg.width, (r * 2) / photoImg.height);
      const dw = photoImg.width * scale;
      const dh = photoImg.height * scale;
      ctx.drawImage(photoImg, width / 2 - dw / 2, py - dh / 2, dw, dh);
      ctx.restore();
      contentY = 740;
    }
  } else {
    // Graceful gold ornament divider
    const lineGrad = ctx.createLinearGradient(width / 2 - 170, 0, width / 2 + 170, 0);
    lineGrad.addColorStop(0, 'rgba(212,175,55,0)');
    lineGrad.addColorStop(0.5, 'rgba(247,231,176,0.9)');
    lineGrad.addColorStop(1, 'rgba(212,175,55,0)');
    ctx.fillStyle = lineGrad;
    ctx.fillRect(width / 2 - 170, 514, 340, 2);
    contentY = 588;
  }

  // 7. Recipient Name
  ctx.fillStyle = 'rgba(212, 175, 55, 0.85)';
  ctx.font = '500 18px "Space Grotesk", sans-serif';
  ctx.fillText('WARMLY DEDICATED TO', width / 2, contentY);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = opts.photoDataUrl ? '700 54px "Space Grotesk", sans-serif' : '700 64px "Space Grotesk", sans-serif';
  const nameLines = wrapText(ctx, displayName, 820).slice(0, 2);
  let y = contentY + (opts.photoDataUrl ? 62 : 74);
  nameLines.forEach((line) => {
    ctx.fillText(line, width / 2, y);
    y += opts.photoDataUrl ? 62 : 72;
  });

  // 8. Styled Framed Quote Box
  const boxTop = y + (opts.photoDataUrl ? 22 : 34);
  const boxH = opts.photoDataUrl ? 226 : 272;
  ctx.save();
  ctx.fillStyle =
    opts.theme === 'starlight'
      ? 'rgba(13, 22, 38, 0.72)'
      : 'rgba(212, 175, 55, 0.08)';
  ctx.strokeStyle = 'rgba(247, 231, 176, 0.34)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(112, boxTop, width - 224, boxH, 26);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (opts.quoteTheme) {
    ctx.fillStyle = 'rgba(212, 175, 55, 0.82)';
    ctx.font = '600 15px "Space Grotesk", sans-serif';
    ctx.fillText(opts.quoteTheme.toUpperCase(), width / 2, boxTop + 44);
  }

  ctx.fillStyle = '#F7E7B0';
  ctx.font = opts.photoDataUrl ? 'italic 500 28px "Inter", sans-serif' : 'italic 500 32px "Inter", sans-serif';
  const quoteLines = wrapText(ctx, `"${opts.quote}"`, 740).slice(0, 4);
  const lineH = opts.photoDataUrl ? 40 : 48;
  const totalTextH = quoteLines.length * lineH;
  let qy = boxTop + (boxH - totalTextH) / 2 + (opts.quoteTheme ? 38 : 26);
  quoteLines.forEach((line) => {
    ctx.fillText(line, width / 2, qy);
    qy += lineH;
  });

  // 9. Footer Attribution
  ctx.fillStyle = goldGrad;
  ctx.font = '400 76px "Great Vibes", cursive';
  ctx.fillText('Team Rishu', width / 2, 1188);

  const divGrad = ctx.createLinearGradient(width / 2 - 140, 0, width / 2 + 140, 0);
  divGrad.addColorStop(0, 'rgba(212,175,55,0)');
  divGrad.addColorStop(0.5, 'rgba(247,231,176,0.75)');
  divGrad.addColorStop(1, 'rgba(212,175,55,0)');
  ctx.fillStyle = divGrad;
  ctx.fillRect(width / 2 - 140, 1208, 280, 1.5);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.font = '500 16px "Space Grotesk", sans-serif';
  ctx.fillText('THE FUTURE IS BUILT HERE  ·  2027', width / 2, 1244);
}

export async function exportGreetingCardBlob(
  opts: GreetingCardOptions
): Promise<Blob | null> {
  const canvas = document.createElement('canvas');
  await renderGreetingCard(canvas, opts);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1);
  });
}

export async function downloadGreetingCardPng(
  opts: GreetingCardOptions
): Promise<boolean> {
  const blob = await exportGreetingCardBlob(opts);
  if (!blob) return false;
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const slug =
    opts.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '2027';
  link.download = `swarnim-inotecs-2027-card-${slug}.png`;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  return true;
}

export async function shareGreetingCardAnywhere(
  opts: GreetingCardOptions
): Promise<'shared-image' | 'downloaded' | 'aborted'> {
  const blob = await exportGreetingCardBlob(opts);
  if (!blob) return 'downloaded';

  const slug =
    opts.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '2027';
  const file = new File([blob], `swarnim-inotecs-2027-${slug}.png`, {
    type: 'image/png',
  });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: `Happy New Year 2027, ${opts.name}!`,
        text: `"${opts.quote}" — Team Rishu | Swarnim Inotecs`,
        files: [file],
      });
      return 'shared-image';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'aborted';
      }
    }
  }

  // Seamless fallback: download the high-res card immediately
  const ok = await downloadGreetingCardPng(opts);
  return ok ? 'downloaded' : 'aborted';
}

export async function copyGreetingCardImage(
  opts: GreetingCardOptions
): Promise<boolean> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.clipboard ||
    typeof ClipboardItem === 'undefined'
  ) {
    return false;
  }
  const blob = await exportGreetingCardBlob(opts);
  if (!blob) return false;
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    return true;
  } catch {
    return false;
  }
}
