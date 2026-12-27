import { PHYSICS_CONSTANTS } from '../config/constants';
import { ClimateScenario, OrbitStatus, SolarPhase } from '../config/enums';
import { SimulationState, TelemetrySnapshot } from '../types/simulation';
import { createSeededRandom } from '../utils/random';

function drawPhasedDisc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  illum: number,
  isWaxing: boolean,
  litFill: string | CanvasGradient,
  nightFill: string,
  rimStroke = 'rgba(148, 163, 184, 0.24)'
): void {
  ctx.fillStyle = nightFill;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = rimStroke;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  if (illum <= 0.005) {
    return;
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = litFill;
  ctx.beginPath();
  if (illum >= 0.995) {
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  } else {
    const rx = radius * Math.abs(2 * illum - 1);
    if (isWaxing) {
      ctx.arc(cx, cy, radius, -Math.PI / 2, Math.PI / 2, false);
      if (illum > 0.5) {
        ctx.ellipse(cx, cy, rx, radius, 0, Math.PI / 2, Math.PI * 1.5, false);
      } else {
        ctx.ellipse(cx, cy, rx, radius, 0, Math.PI / 2, -Math.PI / 2, true);
      }
    } else {
      ctx.arc(cx, cy, radius, -Math.PI / 2, Math.PI / 2, true);
      if (illum > 0.5) {
        ctx.ellipse(cx, cy, rx, radius, 0, Math.PI / 2, -Math.PI / 2, true);
      } else {
        ctx.ellipse(cx, cy, rx, radius, 0, Math.PI / 2, Math.PI * 1.5, false);
      }
    }
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawAuroraBorealis(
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

function drawMagmaSkyAtmosphere(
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

function drawMoltenEjectaRain(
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

function drawHorizonSilhouette(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  magmaIntensity: number,
  impactFlash: number,
  timeSec: number
): void {
  const heat = Math.max(magmaIntensity, impactFlash * 0.85);
  const buildPath = (): void => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h - 22);
    ctx.quadraticCurveTo(w * 0.25, h - 34, w * 0.5, h - 20);
    ctx.quadraticCurveTo(w * 0.78, h - 10, w, h - 26);
    ctx.lineTo(w, h);
    ctx.closePath();
  };

  if (magmaIntensity <= 0.02 && impactFlash <= 0.02) {
    buildPath();
    ctx.fillStyle = '#080e1c';
    ctx.fill();
    return;
  }

  const r = Math.round(8 + (26 - 8) * Math.min(1, heat));
  const g = Math.round(14 + (8 - 14) * Math.min(1, heat));
  const b = Math.round(28 + (6 - 28) * Math.min(1, heat));

  ctx.save();
  buildPath();
  ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
  ctx.fill();

  ctx.strokeStyle = `rgba(251, 146, 60, ${Math.min(0.95, 0.35 + heat * 0.6).toFixed(3)})`;
  ctx.lineWidth = 1.4 + heat * 1.1;
  ctx.beginPath();
  ctx.moveTo(0, h - 22);
  ctx.quadraticCurveTo(w * 0.25, h - 34, w * 0.5, h - 20);
  ctx.quadraticCurveTo(w * 0.78, h - 10, w, h - 26);
  ctx.stroke();

  buildPath();
  ctx.clip();

  const fissures = [
    [
      [w * 0.08, h],
      [w * 0.13, h - 10],
      [w * 0.19, h - 17],
      [w * 0.24, h - 12]
    ],
    [
      [w * 0.31, h],
      [w * 0.35, h - 12],
      [w * 0.39, h - 19]
    ],
    [
      [w * 0.49, h],
      [w * 0.53, h - 8],
      [w * 0.60, h - 14],
      [w * 0.66, h - 9]
    ],
    [
      [w * 0.74, h],
      [w * 0.79, h - 7],
      [w * 0.85, h - 15],
      [w * 0.92, h - 11]
    ],
    [
      [w * 0.21, h - 24],
      [w * 0.26, h - 18],
      [w * 0.30, h - 22]
    ]
  ];

  for (let i = 0; i < fissures.length; i++) {
    const pts = fissures[i];
    const pulse = 0.72 + 0.28 * Math.sin(timeSec * 2.4 + i * 1.7);
    const veinAlpha = Math.min(1, heat * pulse);

    ctx.strokeStyle =
      heat > 0.35
        ? `rgba(249, 115, 22, ${(veinAlpha * 0.92).toFixed(3)})`
        : `rgba(154, 52, 18, ${(veinAlpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = 1.6 + heat * 1.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let j = 1; j < pts.length; j++) {
      ctx.lineTo(pts[j][0], pts[j][1]);
    }
    ctx.stroke();

    if (heat > 0.25) {
      ctx.strokeStyle = `rgba(253, 224, 71, ${(Math.min(1, (heat - 0.15) * 1.1) * pulse).toFixed(3)})`;
      ctx.lineWidth = 0.7 + heat * 0.6;
      ctx.stroke();
    }
  }

  ctx.restore();
}

function drawImpactBlastOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timer: number
): void {
  const flash = Math.exp(-timer * 1.15);
  const cx = w * 0.58;
  const cy = h - 16;

  if (flash > 0.01) {
    ctx.fillStyle = `rgba(255, 247, 214, ${(flash * 0.85).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
  }

  const domeFade = Math.exp(-timer * 0.85);
  if (domeFade > 0.01) {
    const domeR = 22 + timer * 62;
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
    const r1 = 18 + timer * 95;
    ctx.strokeStyle = `rgba(254, 240, 138, ${(ringFade * 0.85).toFixed(3)})`;
    ctx.lineWidth = Math.max(1.2, 4.2 * ringFade);
    ctx.beginPath();
    ctx.arc(cx, cy, r1, Math.PI, 0, false);
    ctx.stroke();

    const r2 = 10 + timer * 135;
    ctx.strokeStyle = `rgba(251, 146, 60, ${(ringFade * 0.65).toFixed(3)})`;
    ctx.lineWidth = Math.max(0.8, 2.8 * ringFade);
    ctx.beginPath();
    ctx.arc(cx, cy, r2, Math.PI, 0, false);
    ctx.stroke();
    ctx.restore();
  }
}

function drawBolideEntry(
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

function drawAsteroidBlastPlume(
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

function drawSootOvercast(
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

function drawAshFall(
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

function drawMeteorShower(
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

function drawSkyComet(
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

function drawIntruderStarInSky(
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

export function renderSkyPreview(
  canvas: HTMLCanvasElement,
  state: SimulationState,
  telemetry: TelemetrySnapshot
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  const w = canvas.width;
  const h = canvas.height;
  const phase = telemetry.phase;

  if (state.solar.engulfed) {
    const fireGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.72);
    fireGrad.addColorStop(0, '#fef08a');
    fireGrad.addColorStop(0.42, '#ef4423');
    fireGrad.addColorStop(1, '#7c1a08');
    ctx.fillStyle = fireGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#fff7ed';
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Planeta absorbido por el Sol', w * 0.5, h * 0.52);
    return;
  }

  const isCollided = state.status === OrbitStatus.Collided;
  const isFreshImpact =
    isCollided &&
    state.collision.postCollisionYears < 0.5 &&
    state.collision.timer < 4.5;
  const impactFlash = isFreshImpact ? Math.exp(-state.collision.timer * 1.15) : 0;
  const magmaIntensity = Math.max(0, Math.min(1, (state.climate.tempC - 380) / 1100));
  const currentDistKm = Math.max(8500, telemetry.currentDistanceKm);
  const currentDistDL = currentDistKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const approachGlow =
    !isCollided && state.status !== OrbitStatus.Ruptured
      ? Math.max(0, Math.min(1, (0.2 - currentDistDL) / 0.15))
      : 0;
  const animTimeSec = isCollided ? state.collision.timer : state.daysElapsed * 0.35;

  const impact = state.asteroidImpact;
  const isAsteroidEntering = impact.active && !impact.impacted && !isCollided;
  const isFreshAsteroidBlast =
    impact.active &&
    impact.impacted &&
    !isCollided &&
    impact.flashTimer < 3.4 &&
    impact.yearsSinceImpact < 8.0;
  const sootDecay = Math.max(0, Math.min(1, (26 - impact.yearsSinceImpact) / 16));
  const sootRamp = impact.yearsSinceImpact > 4 ? 1 : Math.min(1, impact.flashTimer / 1.2);
  const asteroidSootIntensity =
    impact.active &&
    impact.impacted &&
    !isCollided &&
    state.climate.event === ClimateScenario.Winter
      ? sootDecay * sootRamp
      : 0;
  const asteroidFlash = isFreshAsteroidBlast ? Math.exp(-impact.flashTimer * 1.45) : 0;
  const sootTimeSec = impact.impacted ? impact.flashTimer : state.daysElapsed * 0.35;

  const noSunlight =
    state.sun.phase === SolarPhase.BlackHole ||
    state.sun.phase === SolarPhase.NeutronStar ||
    (state.solar.escaped && state.solar.rAU > 10);

  ctx.save();
  if (isFreshImpact && state.collision.timer < 2.2) {
    const shakeAmp = Math.exp(-state.collision.timer * 1.6) * 3.5;
    const dx = Math.sin(state.collision.timer * 47.3) * shakeAmp;
    const dy = Math.cos(state.collision.timer * 53.7) * shakeAmp;
    ctx.translate(dx, dy);
  } else if (isFreshAsteroidBlast && impact.flashTimer < 1.8) {
    const shakeAmp = Math.exp(-impact.flashTimer * 2.1) * 2.2;
    const dx = Math.sin(impact.flashTimer * 49.1) * shakeAmp;
    const dy = Math.cos(impact.flashTimer * 57.3) * shakeAmp;
    ctx.translate(dx, dy);
  }

  const skyGlowAlpha = noSunlight
    ? 0
    : isCollided
      ? 0.35
      : 0.04 + phase.illum * 0.22;
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  ctx.clearRect(0, 0, w, h);
  if (noSunlight) {
    skyGrad.addColorStop(0, '#02040a');
    skyGrad.addColorStop(0.7, '#040812');
    skyGrad.addColorStop(1, '#060b16');
  } else if (state.sun.phase === SolarPhase.RedGiant) {
    skyGrad.addColorStop(0, '#2a0f14');
    skyGrad.addColorStop(0.68, '#5c1f16');
    skyGrad.addColorStop(1, '#8c3119');
  } else if (state.sun.phase === SolarPhase.WhiteDwarf) {
    skyGrad.addColorStop(0, '#04070f');
    skyGrad.addColorStop(0.7, '#09101f');
    skyGrad.addColorStop(1, '#111c33');
  } else {
    skyGrad.addColorStop(0, '#0a1224');
    skyGrad.addColorStop(0.7, `rgba(17, 26, 46, ${(0.95 - skyGlowAlpha * 0.3).toFixed(2)})`);
    skyGrad.addColorStop(1, '#1e2f4f');
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  if (magmaIntensity > 0.01) {
    drawMagmaSkyAtmosphere(ctx, w, h, magmaIntensity, animTimeSec);
  }

  if (asteroidSootIntensity > 0.02) {
    drawSootOvercast(ctx, w, h, asteroidSootIntensity, sootTimeSec);
  }

  if (approachGlow > 0.05) {
    const approachGrad = ctx.createLinearGradient(0, h * 0.45, 0, h);
    approachGrad.addColorStop(0, 'rgba(234, 88, 12, 0)');
    approachGrad.addColorStop(1, `rgba(234, 88, 12, ${(approachGlow * 0.45).toFixed(3)})`);
    ctx.fillStyle = approachGrad;
    ctx.fillRect(0, h * 0.45, w, h * 0.55);
  }

  const randStar = createSeededRandom(777);
  const baseStarAlpha = noSunlight ? 0.9 : Math.max(0.28, 0.85 - phase.illum * 0.45);
  const starVisibility = Math.max(
    0,
    1 -
      magmaIntensity * 1.35 -
      impactFlash * 1.5 -
      asteroidSootIntensity * 0.92 -
      asteroidFlash * 1.2
  );
  const starAlpha = baseStarAlpha * starVisibility;
  if (starAlpha > 0.02) {
    ctx.fillStyle = `rgba(255,255,255,${starAlpha.toFixed(2)})`;
    for (let i = 0; i < 48; i++) {
      ctx.fillRect(randStar() * w, randStar() * (h - 26), 1.2, 1.2);
    }
  }

  if (
    state.solarStorm.auroraIntensity > 0.02 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.55 &&
    asteroidSootIntensity <= 0.65
  ) {
    drawAuroraBorealis(
      ctx,
      w,
      h,
      state.solarStorm.auroraIntensity,
      state.solarStorm.elapsedSec
    );
  }

  if (
    state.comet.meteorShowerIntensity > 0.02 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6 &&
    asteroidSootIntensity < 0.7
  ) {
    drawMeteorShower(
      ctx,
      w,
      h,
      state.comet.meteorShowerIntensity,
      state.comet.elapsedDays * 0.08 + state.daysElapsed * 0.02
    );
  }

  if (
    state.comet.active &&
    !state.solar.engulfed &&
    state.comet.activity > 0.04 &&
    state.comet.earthDistanceAU < 2.4 &&
    magmaIntensity < 0.6 &&
    asteroidSootIntensity < 0.7
  ) {
    drawSkyComet(ctx, w, h, state);
  }

  const ringHeat = isCollided ? Math.exp(-state.collision.postCollisionYears / 9.0) : 0;
  const ringRemaining = isCollided ? state.collision.ringRemaining : 0;

  if (isCollided) {
    const ringAppear = isFreshImpact
      ? Math.min(1, Math.max(0, (state.collision.timer - 0.55) / 1.35))
      : 1;
    const archAlpha = Math.max(0.08, 0.76 * ringRemaining) * ringAppear;
    const rr = noSunlight && ringHeat < 0.15 ? 36 : Math.round(168 + ringHeat * 86);
    const rg = noSunlight && ringHeat < 0.15 ? 44 : Math.round(182 - ringHeat * 46);
    const rb = noSunlight && ringHeat < 0.15 ? 58 : Math.round(202 - ringHeat * 150);

    if (ringAppear > 0.01) {
      ctx.save();
      ctx.translate(w * 0.52, h * 0.88);
      ctx.rotate(-0.18);

      if (ringHeat > 0.12) {
        ctx.strokeStyle = `rgba(251, 146, 60, ${(archAlpha * 0.34 * ringHeat).toFixed(3)})`;
        ctx.lineWidth = Math.max(4, 22 * ringRemaining * ringHeat + 8);
        ctx.beginPath();
        ctx.ellipse(0, 0, w * 0.78, h * 0.58, 0, Math.PI * 1.06, Math.PI * 1.94);
        ctx.stroke();
      }

      ctx.strokeStyle = `rgba(${rr}, ${rg}, ${rb}, ${archAlpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(2, 11 * ringRemaining + ringHeat * 5);
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.78, h * 0.58, 0, Math.PI * 1.06, Math.PI * 1.94);
      ctx.stroke();

      ctx.strokeStyle = `rgba(${rr}, ${rg}, ${rb}, ${(archAlpha * 0.45).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, 5 * ringRemaining);
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.72, h * 0.53, 0, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();

      const randSpeck = createSeededRandom(919);
      const speckCount = Math.round(28 * ringRemaining);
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
  }

  if (isCollided && (magmaIntensity > 0.06 || isFreshImpact)) {
    drawMoltenEjectaRain(
      ctx,
      w,
      h,
      Math.max(magmaIntensity, isFreshImpact ? 0.95 : 0),
      state.collision.timer,
      18
    );
  } else if (approachGlow > 0.3) {
    drawMoltenEjectaRain(ctx, w, h, approachGlow * 0.75, animTimeSec, 8);
  }

  const intruderEarthDist = state.intruder.active
    ? Math.hypot(
        state.intruder.xAU - state.solar.xAU,
        state.intruder.zAU - state.solar.zAU
      )
    : 99;
  if (
    state.intruder.active &&
    !state.solar.engulfed &&
    intruderEarthDist < 5.2 &&
    magmaIntensity < 0.6 &&
    asteroidSootIntensity < 0.7
  ) {
    drawIntruderStarInSky(ctx, w, h, state);
  }

  const refRadius = 14;
  const refX = w * 0.23;
  const refY = h * 0.46;
  const showRefMoon = !(isCollided && !telemetry.hasActiveSatellite);
  if (showRefMoon) {
    const refGrad = ctx.createRadialGradient(refX - 4, refY - 4, 2, refX, refY, refRadius);
    if (noSunlight) {
      refGrad.addColorStop(0, '#64748b');
      refGrad.addColorStop(1, '#334155');
      drawPhasedDisc(ctx, refX, refY, refRadius, 1, true, refGrad, '#0f172a');
    } else {
      refGrad.addColorStop(0, '#e2e8f0');
      refGrad.addColorStop(1, '#94a3b8');
      drawPhasedDisc(ctx, refX, refY, refRadius, phase.illum, phase.isWaxing, refGrad, '#0f172a');
    }
  }

  const targetX = w * 0.7;
  const targetY = h * 0.45;
  let drawRadius = refRadius;
  const brightnessMult = Math.max(0, telemetry.fullBrightnessMultiplier);
  const moonLitScale = Math.max(0.1, Math.min(1, Math.pow(brightnessMult, 0.42)));
  const glowScale = Math.min(1, brightnessMult);
  const mixLit = (nr: number, ng: number, nb: number, lr: number, lg: number, lb: number): string => {
    const cr = Math.round(nr + (lr - nr) * moonLitScale);
    const cg = Math.round(ng + (lg - ng) * moonLitScale);
    const cb = Math.round(nb + (lb - nb) * moonLitScale);
    return `rgb(${cr}, ${cg}, ${cb})`;
  };

  if (isCollided && telemetry.hasActiveSatellite) {
    drawRadius = Math.max(4, Math.min(52, refRadius * telemetry.angularSizeMultiplier));
    if (noSunlight) {
      drawPhasedDisc(
        ctx,
        targetX,
        targetY,
        drawRadius,
        0,
        false,
        '#02040a',
        '#02040a',
        'rgba(148, 163, 184, 0.14)'
      );
    } else {
      if (phase.isSolarEclipse) {
        const corona = ctx.createRadialGradient(
          targetX,
          targetY,
          drawRadius * 0.9,
          targetX,
          targetY,
          drawRadius * 1.85
        );
        corona.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
        corona.addColorStop(0.4, 'rgba(251, 146, 60, 0.35)');
        corona.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = corona;
        ctx.beginPath();
        ctx.arc(targetX, targetY, drawRadius * 1.85, 0, Math.PI * 2);
        ctx.fill();
      } else if (phase.illum > 0.05 && glowScale > 0.01) {
        const glow = ctx.createRadialGradient(
          targetX,
          targetY,
          drawRadius * 0.6,
          targetX,
          targetY,
          drawRadius * 2.0
        );
        glow.addColorStop(
          0,
          `rgba(203, 213, 225, ${(0.28 * phase.illum * glowScale).toFixed(3)})`
        );
        glow.addColorStop(1, 'rgba(148, 163, 184, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(targetX, targetY, drawRadius * 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      const lightShiftX = phase.isWaxing ? drawRadius * 0.3 : -drawRadius * 0.3;
      const discGrad = ctx.createRadialGradient(
        targetX + lightShiftX,
        targetY - drawRadius * 0.25,
        drawRadius * 0.1,
        targetX,
        targetY,
        drawRadius
      );
      discGrad.addColorStop(0, mixLit(11, 17, 32, 241, 245, 249));
      discGrad.addColorStop(0.7, mixLit(11, 17, 32, 148, 163, 184));
      discGrad.addColorStop(1, mixLit(11, 17, 32, 71, 85, 105));
      drawPhasedDisc(
        ctx,
        targetX,
        targetY,
        drawRadius,
        phase.illum,
        phase.isWaxing,
        discGrad,
        '#0b1120'
      );
    }
  } else if (!isCollided) {
    drawRadius = Math.max(3, Math.min(110, refRadius * telemetry.angularSizeMultiplier));

    if (noSunlight) {
      drawPhasedDisc(
        ctx,
        targetX,
        targetY,
        drawRadius,
        0,
        false,
        '#02040a',
        '#02040a',
        'rgba(148, 163, 184, 0.14)'
      );
    } else {
      if (approachGlow > 0.25) {
        const tidalGlow = ctx.createRadialGradient(
          targetX,
          targetY,
          drawRadius * 0.88,
          targetX,
          targetY,
          drawRadius * 1.28
        );
        tidalGlow.addColorStop(0, `rgba(251, 146, 60, ${(0.58 * approachGlow).toFixed(3)})`);
        tidalGlow.addColorStop(0.5, `rgba(234, 88, 12, ${(0.28 * approachGlow).toFixed(3)})`);
        tidalGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
        ctx.fillStyle = tidalGlow;
        ctx.beginPath();
        ctx.arc(targetX, targetY, drawRadius * 1.28, 0, Math.PI * 2);
        ctx.fill();
      }

      if (phase.isSolarEclipse) {
        const corona = ctx.createRadialGradient(
          targetX,
          targetY,
          drawRadius * 0.9,
          targetX,
          targetY,
          drawRadius * 1.85
        );
        corona.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
        corona.addColorStop(0.4, 'rgba(251, 146, 60, 0.35)');
        corona.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = corona;
        ctx.beginPath();
        ctx.arc(targetX, targetY, drawRadius * 1.85, 0, Math.PI * 2);
        ctx.fill();
      } else if (phase.illum > 0.05 && glowScale > 0.01) {
        const glowAlpha = 0.28 * phase.illum * glowScale;
        const glow = ctx.createRadialGradient(
          targetX,
          targetY,
          drawRadius * 0.6,
          targetX,
          targetY,
          drawRadius * 2.1
        );
        glow.addColorStop(0, `rgba(203, 213, 225, ${glowAlpha.toFixed(3)})`);
        glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(targetX, targetY, drawRadius * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      const lightShiftX = phase.isWaxing ? drawRadius * 0.3 : -drawRadius * 0.3;
      const discGrad = ctx.createRadialGradient(
        targetX + lightShiftX,
        targetY - drawRadius * 0.25,
        drawRadius * 0.1,
        targetX,
        targetY,
        drawRadius
      );
      discGrad.addColorStop(0, mixLit(11, 17, 32, 248, 250, 252));
      discGrad.addColorStop(0.7, mixLit(11, 17, 32, 203, 213, 225));
      discGrad.addColorStop(1, mixLit(11, 17, 32, 100, 116, 139));

      drawPhasedDisc(
        ctx,
        targetX,
        targetY,
        drawRadius,
        phase.illum,
        phase.isWaxing,
        discGrad,
        '#0b1120',
        approachGlow > 0.25
          ? `rgba(251, 146, 60, ${(0.35 + approachGlow * 0.5).toFixed(2)})`
          : 'rgba(148, 163, 184, 0.24)'
      );
    }
  }

  if (asteroidSootIntensity > 0.04) {
    ctx.save();
    ctx.fillStyle = `rgba(44, 30, 20, ${(asteroidSootIntensity * 0.48).toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 2; i++) {
      const wispX = ((sootTimeSec * (7 + i * 3) + i * 150) % (w + 220)) - 110;
      const wispY = h * (0.36 + i * 0.2);
      const wispGrad = ctx.createLinearGradient(0, wispY - 22, 0, wispY + 22);
      wispGrad.addColorStop(0, 'rgba(32, 22, 16, 0)');
      wispGrad.addColorStop(0.5, `rgba(32, 22, 16, ${(asteroidSootIntensity * 0.42).toFixed(3)})`);
      wispGrad.addColorStop(1, 'rgba(32, 22, 16, 0)');
      ctx.fillStyle = wispGrad;
      ctx.beginPath();
      ctx.ellipse(wispX, wispY, 130, 22, i === 0 ? -0.03 : 0.03, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  if (isFreshAsteroidBlast && impact.flashTimer < 3.0) {
    drawMoltenEjectaRain(
      ctx,
      w,
      h,
      Math.exp(-impact.flashTimer * 0.65) * 0.75,
      impact.flashTimer,
      10
    );
  }

  if (asteroidSootIntensity > 0.05) {
    drawAshFall(ctx, w, h, asteroidSootIntensity, sootTimeSec);
  }

  if (isAsteroidEntering) {
    drawBolideEntry(ctx, w, h, impact.progress, state.daysElapsed * 0.5);
  }

  drawHorizonSilhouette(
    ctx,
    w,
    h,
    Math.max(magmaIntensity, approachGlow * 0.3),
    Math.max(impactFlash, asteroidFlash * 0.7),
    animTimeSec
  );

  if (isFreshImpact) {
    drawImpactBlastOverlay(ctx, w, h, state.collision.timer);
  }

  if (isFreshAsteroidBlast) {
    drawAsteroidBlastPlume(ctx, w, h, impact.flashTimer);
  }

  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(2, 6, 23, 0.92)';
  ctx.shadowBlur = 4;

  const drawCrispCaption = (text: string, x: number, y: number, color: string): void => {
    ctx.save();
    ctx.shadowBlur = 0;
    const textW = ctx.measureText(text).width;
    ctx.fillStyle = 'rgba(2, 6, 23, 0.62)';
    ctx.beginPath();
    ctx.roundRect(x - textW * 0.5 - 6, y - 9.5, textW + 12, 13, 4);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  };

  if (showRefMoon) {
    drawCrispCaption('Luna ref. (0.52°)', refX, refY + refRadius + 16, '#cbd5e1');
  }

  if (isAsteroidEntering) {
    drawCrispCaption('Bólido 10 km · Reentrada atmosférica', w * 0.5, 16, '#fef08a');
  } else if (isFreshAsteroidBlast && impact.flashTimer < 2.6) {
    drawCrispCaption('Impacto Chicxulub · Columna de eyecta', w * 0.5, 16, '#fed7aa');
  } else if (asteroidSootIntensity > 0.15) {
    drawCrispCaption('Invierno de Impacto · Velo de hollín', w * 0.5, 16, '#d6c3b3');
  } else if (
    state.comet.meteorShowerIntensity > 0.12 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6
  ) {
    drawCrispCaption('Cometa visible · Lluvia de meteoros', w * 0.5, 16, '#bae6fd');
  } else if (
    state.comet.active &&
    state.comet.activity > 0.12 &&
    state.comet.earthDistanceAU < 1.8 &&
    !state.solar.engulfed &&
    magmaIntensity < 0.6
  ) {
    drawCrispCaption('Cometa Gigante visible en el cielo', w * 0.5, 16, '#bae6fd');
  } else if (
    state.intruder.active &&
    !state.solar.engulfed &&
    intruderEarthDist < 4.5 &&
    magmaIntensity < 0.6
  ) {
    drawCrispCaption('Segundo Sol · Enana naranja (0.50 M☉)', w * 0.5, 16, '#fdba74');
  }

  if (isCollided && !telemetry.hasActiveSatellite) {
    if (isFreshImpact && state.collision.timer < 2.2) {
      drawCrispCaption('Impacto lunar · Onda de choque', w * 0.5, h - 10, '#fff7ed');
    } else if (magmaIntensity > 0.25) {
      drawCrispCaption('Cielo de magma · Anillo ígneo', w * 0.5, h - 10, '#fed7aa');
    } else {
      drawCrispCaption(
        ringHeat > 0.25 ? 'Anillo incandescente' : 'Anillo rocoso',
        w * 0.5,
        h - 10,
        ringHeat > 0.25 ? '#fdba74' : '#cbd5e1'
      );
    }
  } else if (isCollided && telemetry.hasActiveSatellite) {
    if (noSunlight) {
      drawCrispCaption(
        'Sin luz solar',
        targetX,
        Math.min(h - 10, targetY + drawRadius + 16),
        '#94a3b8'
      );
    } else {
      drawCrispCaption(
        phase.isSolarEclipse ? 'Eclipse Solar' : 'Proto-Luna',
        targetX,
        Math.min(h - 10, targetY + drawRadius + 16),
        '#e2e8f0'
      );
    }
  } else {
    const captionY =
      drawRadius > h * 0.34 ? h - 10 : Math.min(h - 10, targetY + drawRadius + 16);
    if (noSunlight) {
      drawCrispCaption('Sin luz solar', targetX, captionY, '#94a3b8');
    } else {
      const label =
        state.status === OrbitStatus.Ruptured
          ? 'Escapando al espacio'
          : phase.isSolarEclipse
            ? 'Eclipse Solar'
            : brightnessMult < 0.02
              ? 'Luna en penumbra'
              : state.moonMassMultiplier >= 3.0
                ? 'Súper-Luna'
                : 'Luna simulada';
      drawCrispCaption(label, targetX, captionY, '#e2e8f0');
    }
  }

  ctx.restore();
}
