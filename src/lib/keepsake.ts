import type { NamePoem } from './poetry';
import type { PersonalQuote } from './quotes';
import { sanitizeRecipientName } from './share';
import { assetUrl } from './assets';

const LOGO_URL = assetUrl('/assets/aistudio/WhatsApp_Image_2026-11-23_at_10.59.51_PM_d3bc2254.jpeg');

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadKeepsakeCard(
  rawName: string,
  poem?: NamePoem | null,
  quote?: PersonalQuote | null
): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  try {
    if ('fonts' in document) {
      await document.fonts.ready;
    }
    const name = sanitizeRecipientName(rawName) || 'Everyone';
    const width = 1080;
    const height = 1350;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const bg = ctx.createRadialGradient(width / 2, height * 0.34, 80, width / 2, height / 2, 920);
    bg.addColorStop(0, '#1e1910');
    bg.addColorStop(0.45, '#0b0b0c');
    bg.addColorStop(1, '#050505');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 120; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 2 + 0.4;
      const alpha = Math.random() * 0.5 + 0.1;
      ctx.fillStyle =
        i % 3 === 0 ? `rgba(247, 231, 176, ${alpha})` : `rgba(212, 175, 55, ${alpha * 0.8})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.38)';
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, width - 112, height - 112);

    ctx.strokeStyle = 'rgba(247, 231, 176, 0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(72, 72, width - 144, height - 144);

    // Optional official Swarnim Inotecs emblem
    const logo = await loadImage(LOGO_URL);
    if (logo) {
      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(width / 2 - 48, 102, 96, 96, 18);
      ctx.fill();
      ctx.clip();
      ctx.drawImage(logo, width / 2 - 44, 106, 88, 88);
      ctx.restore();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#F7E7B0';
    ctx.font = '600 22px "Space Grotesk", sans-serif';
    ctx.fillText('SWARNIM INOTECS PRIVATE LIMITED', width / 2, 238);

    ctx.fillStyle = 'rgba(212, 175, 55, 0.72)';
    ctx.font = '400 15px "Inter", sans-serif';
    ctx.fillText('AI  ·  ROBOTICS  ·  INNOVATION  ·  2027', width / 2, 270);

    const divGrad = ctx.createLinearGradient(width / 2 - 130, 0, width / 2 + 130, 0);
    divGrad.addColorStop(0, 'rgba(212,175,55,0)');
    divGrad.addColorStop(0.5, 'rgba(247,231,176,0.85)');
    divGrad.addColorStop(1, 'rgba(212,175,55,0)');
    ctx.fillStyle = divGrad;
    ctx.fillRect(width / 2 - 130, 298, 260, 2);

    const goldGrad = ctx.createLinearGradient(280, 340, 800, 500);
    goldGrad.addColorStop(0, '#9E7B22');
    goldGrad.addColorStop(0.35, '#F7E7B0');
    goldGrad.addColorStop(0.65, '#D4AF37');
    goldGrad.addColorStop(1, '#F7E7B0');

    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.font = '500 24px "Space Grotesk", sans-serif';
    ctx.fillText('HAPPY NEW YEAR', width / 2, 366);

    ctx.fillStyle = goldGrad;
    ctx.font = '800 128px "Orbitron", sans-serif';
    ctx.fillText('2027', width / 2, 488);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 44px "Space Grotesk", sans-serif';
    let y = 576;
    wrapText(ctx, `Dedicated to ${name}`, 820).forEach((line) => {
      ctx.fillText(line, width / 2, y);
      y += 56;
    });

    if (quote) {
      y += 18;
      ctx.fillStyle = 'rgba(212, 175, 55, 0.1)';
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(120, y, width - 240, 148, 20);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F7E7B0';
      ctx.font = 'italic 500 23px "Inter", sans-serif';
      let qy = y + 52;
      wrapText(ctx, `"${quote.text}"`, 760).slice(0, 3).forEach((line) => {
        ctx.fillText(line, width / 2, qy);
        qy += 34;
      });
      y += 192;
    } else {
      y += 26;
    }

    if (poem) {
      ctx.fillStyle = 'rgba(212, 175, 55, 0.78)';
      ctx.font = '500 16px "Space Grotesk", sans-serif';
      ctx.fillText(poem.title.toUpperCase(), width / 2, y);
      y += 38;
      ctx.fillStyle = 'rgba(245, 240, 226, 0.88)';
      ctx.font = '400 22px "Inter", sans-serif';
      poem.lines.forEach((line) => {
        wrapText(ctx, line, 800).forEach((wrapped) => {
          ctx.fillText(wrapped, width / 2, y);
          y += 34;
        });
      });
    }

    ctx.fillStyle = goldGrad;
    ctx.font = '400 96px "Great Vibes", cursive';
    ctx.fillText('Team Rishu', width / 2, 1144);

    ctx.fillStyle = divGrad;
    ctx.fillRect(width / 2 - 155, 1170, 310, 2);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 19px "Space Grotesk", sans-serif';
    ctx.fillText('TEAM RISHU  ·  SWARNIM INOTECS', width / 2, 1214);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
    ctx.font = '400 17px "Inter", sans-serif';
    ctx.fillText('Building Tomorrow. Inspiring Possibilities.', width / 2, 1248);

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    const safeSlug =
      name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'everyone';
    link.download = `swarnim-inotecs-2027-${safeSlug}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
