import { SolarPhase } from '../../config/enums';
import { SimulationState } from '../../types/simulation';
import { createSeededRandom } from '../../utils/random';

export function drawAuroraBorealis(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  intensity: number,
  timeSec: number
): void {
  const horizonGlow = ctx.createLinearGradient(0, h * 0.25, 0, h - 18);
  horizonGlow.addColorStop(0, 'rgba(16, 185, 129, 0)');
  horizonGlow.addColorStop(0.75, `rgba(16, 185, 129, ${(0.22 * intensity).toFixed(3)})`);
  horizonGlow.addColorStop(1, `rgba(52, 211, 153, ${(0.14 * intensity).toFixed(3)})`);
  ctx.fillStyle = horizonGlow;
  ctx.fillRect(0, h * 0.25, w, h - 18);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const ribbons = [
    { baseY: h * 0.34, amp: 14, freq: 2.3, speed: 1.1, height: 48, alpha: 0.42 },
    { baseY: h * 0.28, amp: 11, freq: 3.1, speed: -0.85, height: 42, alpha: 0.32 },
    { baseY: h * 0.42, amp: 10, freq: 1.8, speed: 1.4, height: 34, alpha: 0.28 }
  ];

  for (let r = 0; r < ribbons.length; r++) {
    const rb = ribbons[r];
    for (let x = 0; x < w; x += 3) {
      const nx = x / w;
      const wave =
        Math.sin(nx * Math.PI * rb.freq + timeSec * rb.speed) * rb.amp +
        Math.sin(nx * Math.PI * 5.2 - timeSec * 1.7 + r) * 5;
      const edgeFade = Math.sin(nx * Math.PI);
      const rayPulse =
        0.5 + 0.5 * Math.sin(nx * 46 + timeSec * 2.8 + r * 2.1);
      const colAlpha = rb.alpha * intensity * edgeFade * (0.45 + 0.75 * rayPulse);
      if (colAlpha < 0.01) {
        continue;
      }
      const topY = rb.baseY + wave - rb.height * (0.85 + 0.25 * rayPulse);
      const botY = rb.baseY + wave + 8;
      const grad = ctx.createLinearGradient(x, botY, x, topY);
      grad.addColorStop(0, 'rgba(52, 211, 153, 0)');
      grad.addColorStop(0.24, `rgba(52, 211, 153, ${colAlpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(34, 211, 238, ${(colAlpha * 0.78).toFixed(3)})`);
      grad.addColorStop(0.84, `rgba(168, 85, 247, ${(colAlpha * 0.65).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(x, topY, 3.2, botY - topY);
    }
  }

  ctx.restore();
}

export function drawUnshieldedRadiationSky(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  intensity: number,
  timeSec: number
): void {
  const pulse = 0.78 + 0.22 * Math.sin(timeSec * 6.8);
  const washAlpha = Math.min(0.68, intensity * 0.56 * pulse);
  const washGrad = ctx.createLinearGradient(0, 0, 0, h);
  washGrad.addColorStop(0, `rgba(127, 29, 29, ${(washAlpha * 0.85).toFixed(3)})`);
  washGrad.addColorStop(0.55, `rgba(220, 38, 38, ${(washAlpha * 0.62).toFixed(3)})`);
  washGrad.addColorStop(1, `rgba(192, 38, 211, ${(washAlpha * 0.42).toFixed(3)})`);
  ctx.fillStyle = washGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rand = createSeededRandom(947);
  for (let i = 0; i < 24; i++) {
    const baseX = rand() * w;
    const phase = rand();
    const speed = 0.9 + rand() * 1.1;
    const len = 18 + rand() * 34;
    const angle = 0.35 + rand() * 0.55;
    const p = (phase + timeSec * speed) % 1;
    const headX = (baseX + p * 60) % (w + 30) - 15;
    const headY = -12 + p * (h + 10);
    const tailX = headX - Math.sin(angle) * len;
    const tailY = headY - Math.cos(angle) * len;
    const fade = Math.sin(p * Math.PI) * intensity;
    if (fade < 0.04) {
      continue;
    }
    const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
    grad.addColorStop(0, 'rgba(220, 38, 38, 0)');
    grad.addColorStop(0.55, `rgba(244, 63, 94, ${(0.55 * fade).toFixed(3)})`);
    grad.addColorStop(1, `rgba(255, 228, 230, ${(0.92 * fade).toFixed(3)})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.0 + (i % 3) * 0.55;
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(headX, headY);
    ctx.stroke();

    if (i % 4 === 0) {
      const fx = rand() * w;
      const fy = rand() * (h * 0.72);
      const flash = Math.pow(Math.max(0, Math.sin(timeSec * (5 + i * 0.4) + i * 2.1)), 6) * intensity;
      if (flash > 0.06) {
        const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 14);
        g.addColorStop(0, `rgba(255, 241, 242, ${(flash * 0.85).toFixed(3)})`);
        g.addColorStop(1, 'rgba(236, 72, 153, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(fx, fy, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

export function drawMeteorShower(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  intensity: number,
  timeSec: number
): void {
  const rand = createSeededRandom(829);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  for (let i = 0; i < 16; i++) {
    const startX = rand() * w * 0.95 + w * 0.05;
    const startY = rand() * h * 0.42;
    const phase = rand();
    const speed = 0.62 + rand() * 0.78;
    const len = 24 + rand() * 34;
    const angle = 0.68 + rand() * 0.24;
    const isCyan = i % 2 === 0;

    const p = (phase + timeSec * speed) % 1.45;
    if (p > 1.0) {
      continue;
    }

    const headX = startX - Math.cos(angle) * p * 120;
    const headY = startY + Math.sin(angle) * p * 86;
    const tailX = headX + Math.cos(angle) * len;
    const tailY = headY - Math.sin(angle) * len;
    const fade = Math.sin(p * Math.PI) * intensity;
    if (fade < 0.03) {
      continue;
    }

    const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
    if (isCyan) {
      grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      grad.addColorStop(0.65, `rgba(125, 211, 252, ${(0.55 * fade).toFixed(3)})`);
      grad.addColorStop(1, `rgba(240, 249, 255, ${(0.95 * fade).toFixed(3)})`);
    } else {
      grad.addColorStop(0, 'rgba(245, 158, 11, 0)');
      grad.addColorStop(0.65, `rgba(252, 211, 77, ${(0.52 * fade).toFixed(3)})`);
      grad.addColorStop(1, `rgba(255, 251, 235, ${(0.95 * fade).toFixed(3)})`);
    }

    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.1 + (i % 3) * 0.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(headX, headY);
    ctx.stroke();

    ctx.fillStyle = `rgba(255, 255, 255, ${(0.9 * fade).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(headX, headY, 1.15, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawSkyComet(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  state: SimulationState
): void {
  const apparent = Math.min(
    1,
    (state.comet.activity * 0.72) / Math.max(0.16, state.comet.earthDistanceAU)
  );
  if (apparent < 0.04) {
    return;
  }

  const headX = w * 0.465;
  const headY = h * (0.64 - apparent * 0.06);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const dustLen = 18 + apparent * 42;
  const dustEndX = headX + dustLen * 0.56;
  const dustEndY = headY - dustLen * 0.82;
  const dustGrad = ctx.createLinearGradient(headX, headY, dustEndX, dustEndY);
  dustGrad.addColorStop(0, `rgba(254, 243, 199, ${(0.68 * apparent).toFixed(3)})`);
  dustGrad.addColorStop(0.55, `rgba(245, 158, 11, ${(0.36 * apparent).toFixed(3)})`);
  dustGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');

  const dustOuterGrad = ctx.createLinearGradient(headX, headY, dustEndX, dustEndY);
  dustOuterGrad.addColorStop(0, `rgba(253, 224, 71, ${(0.24 * apparent).toFixed(3)})`);
  dustOuterGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');

  const spreadEnd = 10 + apparent * 14;
  ctx.fillStyle = dustOuterGrad;
  ctx.beginPath();
  ctx.moveTo(headX - 2, headY + 2);
  ctx.quadraticCurveTo(
    headX + dustLen * 0.14,
    headY - dustLen * 0.52,
    dustEndX - spreadEnd * 0.9,
    dustEndY - spreadEnd * 0.25
  );
  ctx.lineTo(dustEndX + spreadEnd * 0.85, dustEndY + spreadEnd * 0.55);
  ctx.quadraticCurveTo(
    headX + dustLen * 0.36,
    headY - dustLen * 0.28,
    headX + 2,
    headY + 2
  );
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = dustGrad;
  ctx.beginPath();
  ctx.moveTo(headX - 1.2, headY + 1);
  ctx.quadraticCurveTo(
    headX + dustLen * 0.18,
    headY - dustLen * 0.5,
    dustEndX - spreadEnd * 0.45,
    dustEndY - spreadEnd * 0.1
  );
  ctx.lineTo(dustEndX + spreadEnd * 0.48, dustEndY + spreadEnd * 0.38);
  ctx.quadraticCurveTo(
    headX + dustLen * 0.32,
    headY - dustLen * 0.3,
    headX + 1.5,
    headY + 1
  );
  ctx.closePath();
  ctx.fill();

  const ionLen = 22 + apparent * 52;
  const ionEndX = headX - ionLen * 0.32;
  const ionEndY = headY - ionLen * 0.94;
  const ionOuter = ctx.createLinearGradient(headX, headY, ionEndX, ionEndY);
  ionOuter.addColorStop(0, `rgba(125, 211, 252, ${(0.52 * apparent).toFixed(3)})`);
  ionOuter.addColorStop(0.55, `rgba(56, 189, 248, ${(0.28 * apparent).toFixed(3)})`);
  ionOuter.addColorStop(1, 'rgba(56, 189, 248, 0)');

  ctx.strokeStyle = ionOuter;
  ctx.lineWidth = 4.2 + apparent * 4.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(headX, headY);
  ctx.lineTo(ionEndX, ionEndY);
  ctx.stroke();

  const ionInner = ctx.createLinearGradient(headX, headY, ionEndX, ionEndY);
  ionInner.addColorStop(0, `rgba(224, 242, 254, ${(0.95 * apparent).toFixed(3)})`);
  ionInner.addColorStop(0.5, `rgba(125, 211, 252, ${(0.65 * apparent).toFixed(3)})`);
  ionInner.addColorStop(1, 'rgba(56, 189, 248, 0)');

  ctx.strokeStyle = ionInner;
  ctx.lineWidth = 1.6 + apparent * 2.0;
  ctx.beginPath();
  ctx.moveTo(headX, headY);
  ctx.lineTo(ionEndX, ionEndY);
  ctx.stroke();

  const comaRadius = 4 + apparent * 9;
  const comaGrad = ctx.createRadialGradient(headX, headY, 0.5, headX, headY, comaRadius);
  comaGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.98 * apparent).toFixed(3)})`);
  comaGrad.addColorStop(0.28, `rgba(186, 230, 253, ${(0.85 * apparent).toFixed(3)})`);
  comaGrad.addColorStop(0.62, `rgba(56, 189, 248, ${(0.35 * apparent).toFixed(3)})`);
  comaGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = comaGrad;
  ctx.beginPath();
  ctx.arc(headX, headY, comaRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, 0.65 + apparent * 0.35).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(headX, headY, 1.2 + apparent * 1.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawIntruderStarInSky(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  state: SimulationState
): void {
  const dEarth = Math.hypot(
    state.intruder.xAU - state.solar.xAU,
    state.intruder.zAU - state.solar.zAU
  );
  if (dEarth >= 5.2) {
    return;
  }

  const apparent = Math.max(
    0.06,
    Math.min(1, Math.pow(Math.max(0, 1 - (dEarth - 1.2) / 4.0), 1.2))
  );
  const cx = w * 0.48;
  const cy = h * 0.32;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const haloR = 18 + apparent * 38;
  const halo = ctx.createRadialGradient(cx, cy, 1, cx, cy, haloR);
  halo.addColorStop(0, `rgba(255, 237, 213, ${(0.88 * apparent).toFixed(3)})`);
  halo.addColorStop(0.24, `rgba(251, 146, 60, ${(0.58 * apparent).toFixed(3)})`);
  halo.addColorStop(0.6, `rgba(234, 88, 12, ${(0.22 * apparent).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
  ctx.fill();

  const spikeLen = 10 + apparent * 20;
  const spikeGradH = ctx.createLinearGradient(cx - spikeLen, cy, cx + spikeLen, cy);
  spikeGradH.addColorStop(0, 'rgba(251, 146, 60, 0)');
  spikeGradH.addColorStop(0.5, `rgba(255, 247, 237, ${(0.65 * apparent).toFixed(3)})`);
  spikeGradH.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.strokeStyle = spikeGradH;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx - spikeLen, cy);
  ctx.lineTo(cx + spikeLen, cy);
  ctx.stroke();

  const spikeGradV = ctx.createLinearGradient(cx, cy - spikeLen, cx, cy + spikeLen);
  spikeGradV.addColorStop(0, 'rgba(251, 146, 60, 0)');
  spikeGradV.addColorStop(0.5, `rgba(255, 247, 237, ${(0.65 * apparent).toFixed(3)})`);
  spikeGradV.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.strokeStyle = spikeGradV;
  ctx.beginPath();
  ctx.moveTo(cx, cy - spikeLen);
  ctx.lineTo(cx, cy + spikeLen);
  ctx.stroke();

  const discR = 2.2 + apparent * 5.2;
  const disc = ctx.createRadialGradient(cx, cy, 0.4, cx, cy, discR);
  disc.addColorStop(0, '#fff7ed');
  disc.addColorStop(0.58, '#fb923c');
  disc.addColorStop(1, '#ea580c');
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(cx, cy, discR, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawIceCometSkyEntry(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  timeSec: number
): void {
  const p = Math.max(0, Math.min(1, progress));
  const eased = p * (0.58 + 0.42 * p);
  const startX = w * 0.14;
  const startY = 24;
  const endX = w * 0.54;
  const endY = h - 18;
  const headX = startX + (endX - startX) * eased;
  const headY = startY + (endY - startY) * eased;
  const dx = endX - startX;
  const dy = endY - startY;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const ux = dx / dist;
  const uy = dy / dist;

  const wakeLen = 34 + p * 74;
  const tailX = headX - ux * wakeLen;
  const tailY = headY - uy * wakeLen;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  if (p > 0.25) {
    const glowAlpha = Math.min(0.42, ((p - 0.25) / 0.75) * 0.4);
    const atmGlow = ctx.createRadialGradient(headX, headY, 3, headX, headY, 56 + p * 46);
    atmGlow.addColorStop(0, `rgba(224, 242, 254, ${glowAlpha.toFixed(3)})`);
    atmGlow.addColorStop(0.46, `rgba(56, 189, 248, ${(glowAlpha * 0.55).toFixed(3)})`);
    atmGlow.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = atmGlow;
    ctx.beginPath();
    ctx.arc(headX, headY, 56 + p * 46, 0, Math.PI * 2);
    ctx.fill();
  }

  const outerWake = ctx.createLinearGradient(tailX, tailY, headX, headY);
  outerWake.addColorStop(0, 'rgba(14, 165, 233, 0)');
  outerWake.addColorStop(0.48, 'rgba(56, 189, 248, 0.52)');
  outerWake.addColorStop(0.84, 'rgba(186, 230, 253, 0.85)');
  outerWake.addColorStop(1, 'rgba(240, 249, 255, 0.98)');
  ctx.strokeStyle = outerWake;
  ctx.lineWidth = 4.6 + p * 6.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(headX, headY);
  ctx.stroke();

  const innerWake = ctx.createLinearGradient(
    tailX + ux * wakeLen * 0.3,
    tailY + uy * wakeLen * 0.3,
    headX,
    headY
  );
  innerWake.addColorStop(0, 'rgba(186, 230, 253, 0)');
  innerWake.addColorStop(0.65, 'rgba(224, 242, 254, 0.85)');
  innerWake.addColorStop(1, 'rgba(255, 255, 255, 1)');
  ctx.strokeStyle = innerWake;
  ctx.lineWidth = 1.8 + p * 2.8;
  ctx.beginPath();
  ctx.moveTo(tailX + ux * wakeLen * 0.3, tailY + uy * wakeLen * 0.3);
  ctx.lineTo(headX, headY);
  ctx.stroke();

  const rand = createSeededRandom(733);
  for (let i = 0; i < 12; i++) {
    const along = 0.08 + rand() * 0.84;
    const spread = (rand() - 0.5) * 16 * (1 - along);
    const flicker = 0.55 + 0.45 * Math.sin(timeSec * 14 + i * 2.1);
    const sx = headX - ux * wakeLen * along - uy * spread;
    const sy = headY - uy * wakeLen * along + ux * spread;
    ctx.fillStyle = `rgba(224, 242, 254, ${(0.88 * (1 - along * 0.62) * flicker).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 0.85 + rand() * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const headRadius = 2.6 + p * 5.8;
  const headGlow = ctx.createRadialGradient(headX, headY, 0.4, headX, headY, headRadius * 2.9);
  headGlow.addColorStop(0, 'rgba(255, 255, 255, 1)');
  headGlow.addColorStop(0.32, 'rgba(186, 230, 253, 0.94)');
  headGlow.addColorStop(0.68, 'rgba(56, 189, 248, 0.58)');
  headGlow.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = headGlow;
  ctx.beginPath();
  ctx.arc(headX, headY, headRadius * 2.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawIceCometSkyImpact(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  postSec: number,
  timeSec: number
): void {
  const cx = w * 0.54;
  const cy = h - 18;
  const flash = Math.exp(-postSec * 2.15);

  if (flash > 0.01) {
    ctx.fillStyle = `rgba(224, 242, 254, ${(flash * 0.58).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }

  const domeFade = Math.exp(-postSec * 1.18);
  if (domeFade > 0.015) {
    const domeR = 14 + postSec * 52;
    const dome = ctx.createRadialGradient(cx, cy, 2, cx, cy, domeR);
    dome.addColorStop(0, `rgba(255, 255, 255, ${Math.min(1, domeFade * 0.96).toFixed(3)})`);
    dome.addColorStop(0.32, `rgba(186, 230, 253, ${(domeFade * 0.84).toFixed(3)})`);
    dome.addColorStop(0.68, `rgba(56, 189, 248, ${(domeFade * 0.56).toFixed(3)})`);
    dome.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = dome;
    ctx.beginPath();
    ctx.arc(cx, cy, domeR, Math.PI, 0, false);
    ctx.lineTo(cx + domeR, h);
    ctx.lineTo(cx - domeR, h);
    ctx.closePath();
    ctx.fill();
  }

  const plumeFade = Math.max(0, Math.min(1, (1.85 - postSec) / 0.72));
  if (plumeFade > 0.02) {
    const stemH = Math.min(h * 0.56, 14 + postSec * 46);
    const stemTop = cy - stemH;
    const capRx = 22 + Math.min(54, postSec * 28);
    const capRy = 11 + Math.min(20, postSec * 11);

    ctx.save();
    ctx.globalAlpha = plumeFade;

    const puffs = [
      { ox: 0, oy: -capRy * 0.14, rx: capRx * 0.78, ry: capRy * 0.88 },
      { ox: -capRx * 0.44, oy: capRy * 0.12, rx: capRx * 0.56, ry: capRy * 0.64 },
      { ox: capRx * 0.44, oy: capRy * 0.12, rx: capRx * 0.56, ry: capRy * 0.64 }
    ];
    for (let i = 0; i < puffs.length; i++) {
      const pf = puffs[i];
      const puffGrad = ctx.createRadialGradient(
        cx + pf.ox,
        stemTop + pf.oy,
        3,
        cx + pf.ox,
        stemTop + pf.oy,
        pf.rx * 1.15
      );
      puffGrad.addColorStop(0, 'rgba(240, 249, 255, 0.88)');
      puffGrad.addColorStop(0.55, 'rgba(186, 230, 253, 0.58)');
      puffGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = puffGrad;
      ctx.beginPath();
      ctx.ellipse(cx + pf.ox, stemTop + pf.oy, pf.rx, pf.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    const stemW = 10 + Math.min(16, postSec * 10);
    const stemGrad = ctx.createLinearGradient(cx - stemW, cy, cx + stemW, cy);
    stemGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    stemGrad.addColorStop(0.32, 'rgba(186, 230, 253, 0.52)');
    stemGrad.addColorStop(0.5, 'rgba(240, 249, 255, 0.78)');
    stemGrad.addColorStop(0.68, 'rgba(186, 230, 253, 0.52)');
    stemGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = stemGrad;
    ctx.beginPath();
    ctx.moveTo(cx - stemW * 1.2, cy);
    ctx.quadraticCurveTo(cx - stemW * 0.55, (cy + stemTop) * 0.5, cx - stemW * 0.8, stemTop);
    ctx.lineTo(cx + stemW * 0.8, stemTop);
    ctx.quadraticCurveTo(cx + stemW * 0.55, (cy + stemTop) * 0.5, cx + stemW * 1.2, cy);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  const ringFade = Math.exp(-postSec * 1.25);
  if (ringFade > 0.02) {
    ctx.save();
    const r = 12 + postSec * 96;
    const shockGrad = ctx.createRadialGradient(cx, cy, Math.max(1, r - 9), cx, cy, r + 4);
    shockGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    shockGrad.addColorStop(0.62, `rgba(186, 230, 253, ${(ringFade * 0.68).toFixed(3)})`);
    shockGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.strokeStyle = shockGrad;
    ctx.lineWidth = Math.max(2.0, 8.5 * ringFade);
    ctx.beginPath();
    ctx.arc(cx, cy, r, Math.PI, 0, false);
    ctx.stroke();
    ctx.restore();
  }

  const sparkFade = Math.exp(-postSec * 1.15);
  if (sparkFade > 0.03) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const rand = createSeededRandom(751);
    for (let i = 0; i < 18; i++) {
      const ang = Math.PI + 0.14 + rand() * (Math.PI - 0.28);
      const speed = 34 + rand() * 82;
      const sx = cx + Math.cos(ang) * speed * postSec;
      const sy = cy + Math.sin(ang) * speed * postSec + 28 * postSec * postSec;
      if (sy > cy + 4) {
        continue;
      }
      const twinkle = 0.6 + 0.4 * Math.sin(timeSec * 12 + i * 1.9);
      ctx.fillStyle = `rgba(224, 242, 254, ${(sparkFade * twinkle * 0.92).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 0.9 + rand() * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export function drawAlphaCentauriEventInSky(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  state: SimulationState
): void {
  const ac = state.alphaCentauri;
  if (!ac.active || ac.phase === SolarPhase.MainSequence) {
    return;
  }

  const sx = w * 0.21;
  const sy = h * 0.25;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  if (ac.nebulaProgress > 0.02) {
    const t = Math.max(0, Math.min(1, (ac.elapsedYears - 330) / 170));
    const outerR = 16 + 38 * t;
    const innerR = 10 + 24 * t;
    const outerGrad = ctx.createRadialGradient(sx, sy, 2, sx, sy, outerR);
    outerGrad.addColorStop(0, `rgba(251, 146, 60, ${(0.28 * ac.nebulaProgress).toFixed(3)})`);
    outerGrad.addColorStop(0.65, `rgba(249, 115, 22, ${(0.18 * ac.nebulaProgress).toFixed(3)})`);
    outerGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = outerGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, outerR, 0, Math.PI * 2);
    ctx.fill();

    const innerGrad = ctx.createRadialGradient(sx, sy, 1, sx, sy, innerR);
    innerGrad.addColorStop(0, `rgba(224, 242, 254, ${(0.45 * ac.nebulaProgress).toFixed(3)})`);
    innerGrad.addColorStop(0.58, `rgba(56, 189, 248, ${(0.32 * ac.nebulaProgress).toFixed(3)})`);
    innerGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = innerGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, innerR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(103, 232, 249, ${(0.34 * ac.nebulaProgress).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(sx, sy, innerR * 0.92, innerR * 0.72, 0.35, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (ac.phase === SolarPhase.Subgiant || ac.phase === SolarPhase.RedGiant) {
    const boost = Math.min(1, Math.log10(1 + ac.luminositySolar) / 2.6);
    const haloR = 12 + 24 * boost;
    const isRed = ac.phase === SolarPhase.RedGiant;
    const haloGrad = ctx.createRadialGradient(sx, sy, 1, sx, sy, haloR);
    haloGrad.addColorStop(0, 'rgba(255, 248, 232, 0.95)');
    haloGrad.addColorStop(
      0.22,
      isRed
        ? `rgba(249, 115, 22, ${(0.62 + 0.25 * boost).toFixed(3)})`
        : `rgba(251, 191, 36, ${(0.55 + 0.25 * boost).toFixed(3)})`
    );
    haloGrad.addColorStop(
      0.55,
      isRed
        ? `rgba(220, 38, 38, ${(0.22 + 0.16 * boost).toFixed(3)})`
        : `rgba(245, 158, 11, ${(0.18 + 0.14 * boost).toFixed(3)})`
    );
    haloGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, haloR, 0, Math.PI * 2);
    ctx.fill();

    const spikeLen = 10 + 22 * boost;
    ctx.strokeStyle = `rgba(255, 237, 213, ${(0.42 + 0.42 * boost).toFixed(3)})`;
    ctx.lineWidth = 1.0 + 0.6 * boost;
    ctx.beginPath();
    ctx.moveTo(sx - spikeLen, sy);
    ctx.lineTo(sx + spikeLen, sy);
    ctx.moveTo(sx, sy - spikeLen);
    ctx.lineTo(sx, sy + spikeLen);
    ctx.stroke();

    ctx.fillStyle = isRed ? '#ffedd5' : '#fef9c3';
    ctx.beginPath();
    ctx.arc(sx, sy, 1.6 + 2.2 * boost, 0, Math.PI * 2);
    ctx.fill();
  } else if (ac.phase === SolarPhase.WhiteDwarf) {
    ctx.fillStyle = 'rgba(219, 234, 254, 0.35)';
    ctx.beginPath();
    ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
