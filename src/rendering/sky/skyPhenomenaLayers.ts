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
