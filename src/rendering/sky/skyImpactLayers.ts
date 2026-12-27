import { SimulationState } from '../../types/simulation';
import { createSeededRandom } from '../../utils/random';

export function drawMagmaSkyAtmosphere(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  magmaIntensity: number,
  timeSec: number
): void {
  const alpha = Math.min(1, magmaIntensity * 1.15);
  ctx.save();
  ctx.globalAlpha = alpha;
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#2a0605');
  grad.addColorStop(0.45, '#5e1209');
  grad.addColorStop(0.78, '#9a260c');
  grad.addColorStop(1, '#ea580c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 5; i++) {
    const baseY = h * (0.14 + i * 0.145);
    const drift = ((timeSec * (8 + i * 3.5) + i * 97) % (w + 180)) - 90;
    const bandH = 14 + (i % 3) * 7;
    const plumeGrad = ctx.createLinearGradient(0, baseY - bandH, 0, baseY + bandH);
    plumeGrad.addColorStop(0, 'rgba(36, 9, 6, 0)');
    plumeGrad.addColorStop(0.42, `rgba(36, 9, 6, ${(0.34 * alpha).toFixed(3)})`);
    plumeGrad.addColorStop(0.78, `rgba(251, 146, 60, ${(0.24 * alpha).toFixed(3)})`);
    plumeGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = plumeGrad;
    ctx.beginPath();
    ctx.ellipse(drift, baseY, 115 + i * 18, bandH, -0.04, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse((drift + w * 0.55) % (w + 180) - 90, baseY + 6, 95 + i * 12, bandH * 0.72, 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawMoltenEjectaRain(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  intensity: number,
  timeSec: number,
  count: number
): void {
  const rand = createSeededRandom(313);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  for (let i = 0; i < count; i++) {
    const seedX = rand();
    const seedPhase = rand();
    const speed = 0.28 + rand() * 0.42;
    const len = 14 + rand() * 24;
    const thickness = 0.9 + rand() * 1.4;
    const angle = 0.42 + rand() * 0.22;

    const p = (seedPhase + timeSec * speed) % 1;
    const headX = seedX * (w + 80) - 40 + p * 68;
    const headY = -20 + p * (h + 24);
    const tailX = headX - Math.sin(angle) * len;
    const tailY = headY - Math.cos(angle) * len;

    const fade = Math.sin(p * Math.PI) * intensity;
    if (fade < 0.03) {
      continue;
    }

    const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
    grad.addColorStop(0, 'rgba(234, 88, 12, 0)');
    grad.addColorStop(0.55, `rgba(249, 115, 22, ${(0.55 * fade).toFixed(3)})`);
    grad.addColorStop(1, `rgba(254, 240, 138, ${(0.92 * fade).toFixed(3)})`);

    ctx.strokeStyle = grad;
    ctx.lineWidth = thickness;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(headX, headY);
    ctx.stroke();

    ctx.fillStyle = `rgba(255, 251, 235, ${(0.88 * fade).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(headX, headY, thickness * 0.72, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawRocheTidalStreaks(
  ctx: CanvasRenderingContext2D,
  moonX: number,
  moonY: number,
  moonR: number,
  stress: number,
  timeSec: number
): void {
  if (stress <= 0.05) {
    return;
  }
  const rand = createSeededRandom(4049);
  ctx.save();
  ctx.translate(moonX, moonY);
  const alpha = Math.min(0.95, 0.25 + stress * 0.72);
  const streakLen = moonR * (0.9 + stress * 2.1);

  for (let side = -1; side <= 1; side += 2) {
    const grad = ctx.createLinearGradient(
      side * moonR * 0.65,
      0,
      side * (moonR + streakLen),
      side * streakLen * 0.32
    );
    grad.addColorStop(0, `rgba(251, 146, 60, ${(alpha * 0.78).toFixed(3)})`);
    grad.addColorStop(0.5, `rgba(203, 213, 225, ${(alpha * 0.45).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(148, 163, 184, 0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(2, moonR * (0.14 + stress * 0.16));
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(side * moonR * 0.72, -side * moonR * 0.18);
    ctx.quadraticCurveTo(
      side * (moonR + streakLen * 0.48),
      -side * moonR * 0.05,
      side * (moonR + streakLen),
      side * streakLen * 0.34
    );
    ctx.stroke();

    const speckCount = Math.round(12 + stress * 16);
    for (let i = 0; i < speckCount; i++) {
      const p = (rand() + timeSec * (0.28 + rand() * 0.35)) % 1;
      const sx = side * (moonR * 0.75 + p * streakLen * 1.15);
      const sy =
        side * p * p * streakLen * 0.36 + (rand() - 0.5) * moonR * (0.22 + p * 0.45);
      const fade = (1 - p) * alpha;
      ctx.fillStyle =
        p < 0.45
          ? `rgba(254, 215, 170, ${fade.toFixed(3)})`
          : `rgba(226, 232, 240, ${(fade * 0.85).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 0.9 + rand() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawImpactBlastOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timer: number,
  debrisMassScale = 1.0
): void {
  const scale = Math.max(0.45, Math.min(2.0, debrisMassScale));
  const flash = Math.exp(-timer * 1.15) * Math.min(1.0, 0.62 + 0.35 * scale);
  const cx = w * 0.58;
  const cy = h - 16;

  if (flash > 0.01) {
    ctx.fillStyle = `rgba(255, 247, 214, ${(flash * 0.85).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }

  const domeFade = Math.exp(-timer * 0.85);
  if (domeFade > 0.01) {
    const domeR = (22 + timer * 62) * (0.7 + 0.35 * scale);
    const dome = ctx.createRadialGradient(cx, cy, 4, cx, cy, domeR);
    dome.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, domeFade * 1.05).toFixed(3)})`);
    dome.addColorStop(0.28, `rgba(253, 224, 71, ${(domeFade * 0.92).toFixed(3)})`);
    dome.addColorStop(0.62, `rgba(249, 115, 22, ${(domeFade * 0.72).toFixed(3)})`);
    dome.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = dome;
    ctx.beginPath();
    ctx.arc(cx, cy, domeR, Math.PI, 0, false);
    ctx.lineTo(cx + domeR, h);
    ctx.lineTo(cx - domeR, h);
    ctx.closePath();
    ctx.fill();
  }

  const ringFade = Math.exp(-timer * 0.72);
  if (ringFade > 0.02) {
    ctx.save();
    const r1 = (18 + timer * 95) * (0.75 + 0.3 * scale);
    ctx.strokeStyle = `rgba(254, 240, 138, ${(ringFade * 0.85).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.2, 4.2 * ringFade * Math.min(1.4, scale));
    ctx.beginPath();
    ctx.arc(cx, cy, r1, Math.PI, 0, false);
    ctx.stroke();

    const r2 = (10 + timer * 135) * (0.75 + 0.3 * scale);
    ctx.strokeStyle = `rgba(251, 146, 60, ${(ringFade * 0.65).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.8, 2.8 * ringFade * Math.min(1.4, scale));
    ctx.beginPath();
    ctx.arc(cx, cy, r2, Math.PI, 0, false);
    ctx.stroke();
    ctx.restore();
  }
}

export function drawDebrisRingArch(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  state: SimulationState,
  isFreshImpact: boolean,
  ringHeat: number,
  ringRemaining: number,
  noSunlight: boolean,
  debrisMassScale = 1.0
): void {
  const ringAppear = isFreshImpact
    ? Math.min(1, Math.max(0, (state.collision.timer - 0.55) / 1.35))
    : 1;
  if (ringAppear <= 0.01) {
    return;
  }

  const scale = Math.max(0.4, Math.min(1.9, debrisMassScale));
  const archAlpha = Math.max(0.08, Math.min(0.95, 0.56 + 0.25 * scale) * ringRemaining) * ringAppear;
  const rr = noSunlight && ringHeat < 0.15 ? 36 : Math.round(168 + ringHeat * 86);
  const rg = noSunlight && ringHeat < 0.15 ? 44 : Math.round(182 - ringHeat * 46);
  const rb = noSunlight && ringHeat < 0.15 ? 58 : Math.round(202 - ringHeat * 150);

  ctx.save();
  ctx.translate(w * 0.52, h * 0.88);
  ctx.rotate(-0.18);

  if (ringHeat > 0.12) {
    ctx.strokeStyle = `rgba(251, 146, 60, ${(archAlpha * 0.34 * ringHeat).toFixed(3)})`;
    ctx.lineWidth = Math.max(4, (22 * ringRemaining * ringHeat + 8) * (0.65 + 0.45 * scale));
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.78, h * 0.58, 0, Math.PI * 1.06, Math.PI * 1.94);
    ctx.stroke();
  }

  ctx.strokeStyle = `rgba(${rr}, ${rg}, ${rb}, ${archAlpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(2, (11 * ringRemaining + ringHeat * 5) * (0.6 + 0.5 * scale));
  ctx.beginPath();
  ctx.ellipse(0, 0, w * 0.78, h * 0.58, 0, Math.PI * 1.06, Math.PI * 1.94);
  ctx.stroke();

  ctx.strokeStyle = `rgba(${rr}, ${rg}, ${rb}, ${(archAlpha * 0.45).toFixed(3)})`;
  ctx.lineWidth = Math.max(1, 5 * ringRemaining * (0.6 + 0.5 * scale));
  ctx.beginPath();
  ctx.ellipse(0, 0, w * 0.72, h * 0.53, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();

  const randSpeck = createSeededRandom(919);
  const speckCount = Math.round(28 * ringRemaining * (0.65 + 0.45 * scale));
  for (let i = 0; i < speckCount; i++) {
    const baseAng = Math.PI * (1.08 + randSpeck() * 0.84);
    const speed = 0.05 + randSpeck() * 0.08;
    const tSpan = (baseAng - Math.PI * 1.08 + state.collision.timer * speed) % (Math.PI * 0.84);
    const ang = Math.PI * 1.08 + tSpan;
    const rx = w * (0.72 + randSpeck() * 0.08);
    const ry = h * (0.53 + randSpeck() * 0.06);
    const sx = Math.cos(ang) * rx;
    const sy = Math.sin(ang) * ry;
    const sAlpha = archAlpha * (ringHeat > 0.2 ? 0.9 : 0.45);
    ctx.fillStyle =
      ringHeat > 0.25
        ? `rgba(254, 240, 138, ${sAlpha.toFixed(3)})`
        : `rgba(226, 232, 240, ${sAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 0.9 + randSpeck() * 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
