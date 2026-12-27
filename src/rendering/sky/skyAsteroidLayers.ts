import { createSeededRandom } from '../../utils/random';

export function drawBolideEntry(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  timeSec: number
): void {
  const p = Math.max(0, Math.min(1, progress));
  const eased = p * (0.65 + 0.35 * p);
  const startX = w * 0.96;
  const startY = 30;
  const endX = w * 0.44;
  const endY = h - 18;
  const headX = startX + (endX - startX) * eased;
  const headY = startY + (endY - startY) * eased;
  const dx = endX - startX;
  const dy = endY - startY;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / dist;
  const uy = dy / dist;

  const wakeLen = 36 + p * 78;
  const tailX = headX - ux * wakeLen;
  const tailY = headY - uy * wakeLen;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  if (p > 0.35) {
    const skyGlowAlpha = Math.min(0.45, ((p - 0.35) / 0.65) * 0.42);
    const atmGlow = ctx.createRadialGradient(headX, headY, 4, headX, headY, 64 + p * 54);
    atmGlow.addColorStop(0, `rgba(254, 240, 138, ${skyGlowAlpha.toFixed(3)})`);
    atmGlow.addColorStop(0.45, `rgba(249, 115, 22, ${(skyGlowAlpha * 0.55).toFixed(3)})`);
    atmGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = atmGlow;
    ctx.beginPath();
    ctx.arc(headX, headY, 64 + p * 54, 0, Math.PI * 2);
    ctx.fill();
  }

  const outerWake = ctx.createLinearGradient(tailX, tailY, headX, headY);
  outerWake.addColorStop(0, 'rgba(120, 53, 15, 0)');
  outerWake.addColorStop(0.45, 'rgba(234, 88, 12, 0.55)');
  outerWake.addColorStop(0.85, 'rgba(251, 191, 36, 0.85)');
  outerWake.addColorStop(1, 'rgba(255, 251, 235, 0.95)');
  ctx.strokeStyle = outerWake;
  ctx.lineWidth = 4.5 + p * 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(headX, headY);
  ctx.stroke();

  const innerWake = ctx.createLinearGradient(tailX + ux * wakeLen * 0.35, tailY + uy * wakeLen * 0.35, headX, headY);
  innerWake.addColorStop(0, 'rgba(254, 240, 138, 0)');
  innerWake.addColorStop(0.65, 'rgba(254, 240, 138, 0.82)');
  innerWake.addColorStop(1, 'rgba(255, 255, 255, 1)');
  ctx.strokeStyle = innerWake;
  ctx.lineWidth = 1.8 + p * 3.0;
  ctx.beginPath();
  ctx.moveTo(tailX + ux * wakeLen * 0.35, tailY + uy * wakeLen * 0.35);
  ctx.lineTo(headX, headY);
  ctx.stroke();

  const rand = createSeededRandom(612);
  for (let i = 0; i < 10; i++) {
    const along = 0.1 + rand() * 0.82;
    const spread = (rand() - 0.5) * 14 * (1 - along);
    const flicker = 0.55 + 0.45 * Math.sin(timeSec * 16 + i * 2.3);
    const sx = headX - ux * wakeLen * along - uy * spread;
    const sy = headY - uy * wakeLen * along + ux * spread;
    ctx.fillStyle = `rgba(253, 224, 71, ${(0.85 * (1 - along * 0.65) * flicker).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 0.9 + rand() * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const headRadius = 2.5 + p * 7.0;
  const headGlow = ctx.createRadialGradient(headX, headY, 0.5, headX, headY, headRadius * 2.8);
  headGlow.addColorStop(0, 'rgba(255, 255, 255, 1)');
  headGlow.addColorStop(0.32, 'rgba(254, 240, 138, 0.95)');
  headGlow.addColorStop(0.68, 'rgba(249, 115, 22, 0.65)');
  headGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = headGlow;
  ctx.beginPath();
  ctx.arc(headX, headY, headRadius * 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawAsteroidBlastPlume(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  flashTimer: number
): void {
  const cx = w * 0.44;
  const cy = h - 18;
  const flash = Math.exp(-flashTimer * 1.45);

  if (flash > 0.01) {
    ctx.fillStyle = `rgba(255, 248, 224, ${(flash * 0.72).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }

  const domeFade = Math.exp(-flashTimer * 0.78);
  if (domeFade > 0.01) {
    const domeR = 16 + flashTimer * 48;
    const dome = ctx.createRadialGradient(cx, cy, 3, cx, cy, domeR);
    dome.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, domeFade * 0.98).toFixed(3)})`);
    dome.addColorStop(0.3, `rgba(253, 224, 71, ${(domeFade * 0.88).toFixed(3)})`);
    dome.addColorStop(0.65, `rgba(234, 88, 12, ${(domeFade * 0.68).toFixed(3)})`);
    dome.addColorStop(1, 'rgba(154, 52, 18, 0)');
    ctx.fillStyle = dome;
    ctx.beginPath();
    ctx.arc(cx, cy, domeR, Math.PI, 0, false);
    ctx.lineTo(cx + domeR, h);
    ctx.lineTo(cx - domeR, h);
    ctx.closePath();
    ctx.fill();
  }

  const plumeFade = Math.max(0, Math.min(1, (3.4 - flashTimer) / 1.1));
  if (plumeFade > 0.02) {
    const stemH = Math.min(h * 0.62, 16 + flashTimer * 44);
    const stemTop = cy - stemH;
    const stemW = 14 + Math.min(20, flashTimer * 8);
    const capRx = 26 + Math.min(58, flashTimer * 24);
    const capRy = 13 + Math.min(22, flashTimer * 8);

    ctx.save();
    ctx.globalAlpha = plumeFade;

    const stemGrad = ctx.createLinearGradient(cx - stemW, cy, cx + stemW, cy);
    stemGrad.addColorStop(0, 'rgba(28, 19, 15, 0)');
    stemGrad.addColorStop(0.28, 'rgba(42, 26, 18, 0.88)');
    stemGrad.addColorStop(0.5, 'rgba(234, 88, 12, 0.72)');
    stemGrad.addColorStop(0.72, 'rgba(42, 26, 18, 0.88)');
    stemGrad.addColorStop(1, 'rgba(28, 19, 15, 0)');
    ctx.fillStyle = stemGrad;
    ctx.beginPath();
    ctx.moveTo(cx - stemW * 1.15, cy);
    ctx.quadraticCurveTo(cx - stemW * 0.55, (cy + stemTop) * 0.5, cx - stemW * 0.85, stemTop);
    ctx.lineTo(cx + stemW * 0.85, stemTop);
    ctx.quadraticCurveTo(cx + stemW * 0.55, (cy + stemTop) * 0.5, cx + stemW * 1.15, cy);
    ctx.closePath();
    ctx.fill();

    const underGlow = ctx.createRadialGradient(cx, stemTop + capRy * 0.55, 2, cx, stemTop + capRy * 0.3, capRx * 0.9);
    underGlow.addColorStop(0, 'rgba(251, 146, 60, 0.85)');
    underGlow.addColorStop(0.5, 'rgba(194, 65, 12, 0.45)');
    underGlow.addColorStop(1, 'rgba(42, 26, 18, 0)');
    ctx.fillStyle = underGlow;
    ctx.beginPath();
    ctx.ellipse(cx, stemTop + capRy * 0.28, capRx, capRy * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();

    const capGrad = ctx.createRadialGradient(cx, stemTop - capRy * 0.25, 4, cx, stemTop, capRx * 1.15);
    capGrad.addColorStop(0, 'rgba(64, 44, 34, 0.86)');
    capGrad.addColorStop(0.55, 'rgba(38, 27, 21, 0.72)');
    capGrad.addColorStop(1, 'rgba(24, 18, 15, 0)');
    ctx.fillStyle = capGrad;

    const puffs = [
      { ox: 0, oy: -capRy * 0.16, rx: capRx * 0.78, ry: capRy * 0.88 },
      { ox: -capRx * 0.46, oy: capRy * 0.1, rx: capRx * 0.56, ry: capRy * 0.66 },
      { ox: capRx * 0.46, oy: capRy * 0.1, rx: capRx * 0.56, ry: capRy * 0.66 }
    ];
    for (let i = 0; i < puffs.length; i++) {
      const pf = puffs[i];
      ctx.beginPath();
      ctx.ellipse(cx + pf.ox, stemTop + pf.oy, pf.rx, pf.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const coreHighlight = ctx.createRadialGradient(
      cx,
      stemTop + capRy * 0.42,
      2,
      cx,
      stemTop + capRy * 0.22,
      capRx * 0.58
    );
    coreHighlight.addColorStop(0, 'rgba(254, 215, 170, 0.72)');
    coreHighlight.addColorStop(0.45, 'rgba(249, 115, 22, 0.42)');
    coreHighlight.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = coreHighlight;
    ctx.beginPath();
    ctx.ellipse(cx, stemTop + capRy * 0.28, capRx * 0.64, capRy * 0.54, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  const ringFade = Math.exp(-flashTimer * 0.92);
  if (ringFade > 0.02) {
    ctx.save();
    const r = 14 + flashTimer * 92;
    const shockGrad = ctx.createRadialGradient(cx, cy, Math.max(1, r - 10), cx, cy, r + 4);
    shockGrad.addColorStop(0, 'rgba(253, 224, 71, 0)');
    shockGrad.addColorStop(0.65, `rgba(253, 224, 71, ${(ringFade * 0.52).toFixed(3)})`);
    shockGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.strokeStyle = shockGrad;
    ctx.lineWidth = Math.max(2.0, 9.0 * ringFade);
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 0, false);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawSootOvercast(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sootIntensity: number,
  timeSec: number
): void {
  const alpha = Math.min(0.88, sootIntensity * 0.88);
  ctx.save();
  ctx.globalAlpha = alpha;
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#1a1412');
  grad.addColorStop(0.56, '#30231b');
  grad.addColorStop(1, '#4a3525');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 5; i++) {
    const baseY = h * (0.14 + i * 0.16);
    const drift = ((timeSec * (5 + i * 2.1) + i * 83) % (w + 200)) - 100;
    const bandH = 16 + (i % 3) * 8;
    const bankGrad = ctx.createLinearGradient(0, baseY - bandH, 0, baseY + bandH);
    bankGrad.addColorStop(0, 'rgba(24, 18, 15, 0)');
    bankGrad.addColorStop(0.45, 'rgba(24, 18, 15, 0.56)');
    bankGrad.addColorStop(0.82, 'rgba(112, 78, 52, 0.24)');
    bankGrad.addColorStop(1, 'rgba(112, 78, 52, 0)');
    ctx.fillStyle = bankGrad;
    ctx.beginPath();
    ctx.ellipse(drift, baseY, 125 + i * 16, bandH, 0.02, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse((drift + w * 0.52) % (w + 200) - 100, baseY + 5, 102 + i * 10, bandH * 0.78, -0.02, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawSootForegroundVeil(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sootIntensity: number,
  sootTimeSec: number
): void {
  ctx.save();
  ctx.fillStyle = `rgba(44, 30, 20, ${(sootIntensity * 0.48).toFixed(3)})`;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2; i++) {
    const wispX = ((sootTimeSec * (7 + i * 3) + i * 150) % (w + 220)) - 110;
    const wispY = h * (0.36 + i * 0.2);
    const wispGrad = ctx.createLinearGradient(0, wispY - 22, 0, wispY + 22);
    wispGrad.addColorStop(0, 'rgba(32, 22, 16, 0)');
    wispGrad.addColorStop(0.5, `rgba(32, 22, 16, ${(sootIntensity * 0.42).toFixed(3)})`);
    wispGrad.addColorStop(1, 'rgba(32, 22, 16, 0)');
    ctx.fillStyle = wispGrad;
    ctx.beginPath();
    ctx.ellipse(wispX, wispY, 130, 22, i === 0 ? -0.03 : 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawAshFall(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sootIntensity: number,
  timeSec: number
): void {
  const rand = createSeededRandom(521);
  ctx.save();
  for (let i = 0; i < 36; i++) {
    const baseX = rand() * w;
    const phase = rand();
    const speed = 0.055 + rand() * 0.075;
    const size = 0.9 + rand() * 1.5;
    const swayAmp = 4 + rand() * 8;
    const p = (phase + timeSec * speed) % 1;
    const x = (baseX + Math.sin(timeSec * 1.3 + i) * swayAmp + w) % w;
    const y = -6 + p * (h - 6);
    const alpha = sootIntensity * (0.28 + 0.45 * Math.sin(p * Math.PI));
    if (alpha < 0.02) {
      continue;
    }
    ctx.fillStyle =
      i % 3 === 0
        ? `rgba(214, 182, 148, ${alpha.toFixed(3)})`
        : `rgba(168, 162, 158, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
