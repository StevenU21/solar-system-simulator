import { PHYSICS_CONSTANTS } from '../config/constants';
import { OrbitStatus, SolarPhase } from '../config/enums';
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

  const noSunlight =
    state.sun.phase === SolarPhase.BlackHole ||
    state.sun.phase === SolarPhase.NeutronStar ||
    (state.solar.escaped && state.solar.rAU > 10);
  const skyGlowAlpha =
    noSunlight
      ? 0
      : state.status === OrbitStatus.Collided
        ? 0.35
        : 0.04 + phase.illum * 0.22;
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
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

  const randStar = createSeededRandom(777);
  const starAlpha = noSunlight ? 0.9 : Math.max(0.28, 0.85 - phase.illum * 0.45);
  ctx.fillStyle = `rgba(255,255,255,${starAlpha.toFixed(2)})`;
  for (let i = 0; i < 48; i++) {
    ctx.fillRect(randStar() * w, randStar() * (h - 26), 1.2, 1.2);
  }

  if (state.solarStorm.auroraIntensity > 0.02 && !state.solar.engulfed) {
    drawAuroraBorealis(
      ctx,
      w,
      h,
      state.solarStorm.auroraIntensity,
      state.solarStorm.elapsedSec
    );
  }

  ctx.fillStyle = '#080e1c';
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h - 22);
  ctx.quadraticCurveTo(w * 0.25, h - 34, w * 0.5, h - 20);
  ctx.quadraticCurveTo(w * 0.78, h - 10, w, h - 26);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  const refRadius = 14;
  const refX = w * 0.23;
  const refY = h * 0.46;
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

  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Luna ref. (0.52°)', refX, refY + refRadius + 16);

  const targetX = w * 0.70;
  const targetY = h * 0.45;

  if (state.status === OrbitStatus.Collided) {
    const ringHeat = Math.exp(-state.collision.postCollisionYears / 9.0);
    const ringRemaining = state.collision.ringRemaining;
    const archAlpha = Math.max(0.08, 0.72 * ringRemaining);
    const rr = noSunlight && ringHeat < 0.15 ? 36 : Math.round(168 + ringHeat * 86);
    const rg = noSunlight && ringHeat < 0.15 ? 44 : Math.round(182 - ringHeat * 46);
    const rb = noSunlight && ringHeat < 0.15 ? 58 : Math.round(202 - ringHeat * 150);

    ctx.save();
    ctx.translate(w * 0.52, h * 0.88);
    ctx.rotate(-0.18);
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
    ctx.restore();

    if (telemetry.hasActiveSatellite) {
      const drawRadius = Math.max(4, Math.min(52, refRadius * telemetry.angularSizeMultiplier));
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
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(
          'Sin luz solar',
          targetX,
          Math.min(h - 30, targetY + drawRadius + 16)
        );
        return;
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
      } else if (phase.illum > 0.05) {
        const glow = ctx.createRadialGradient(
          targetX,
          targetY,
          drawRadius * 0.6,
          targetX,
          targetY,
          drawRadius * 2.0
        );
        glow.addColorStop(0, `rgba(203, 213, 225, ${(0.28 * phase.illum).toFixed(2)})`);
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
      discGrad.addColorStop(0, '#f1f5f9');
      discGrad.addColorStop(0.7, '#94a3b8');
      discGrad.addColorStop(1, '#475569');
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

      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(
        phase.isSolarEclipse ? 'Eclipse Solar' : 'Proto-Luna',
        targetX,
        Math.min(h - 30, targetY + drawRadius + 16)
      );
    } else {
      ctx.fillStyle = ringHeat > 0.25 ? '#fdba74' : '#cbd5e1';
      ctx.fillText(
        ringHeat > 0.25 ? 'Anillo incandescente' : 'Anillo rocoso',
        targetX,
        h - 32
      );
    }
    return;
  }

  const currentDistKm = Math.max(12000, telemetry.currentDistanceKm);
  const currentDistDL = currentDistKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const relativeSize = 1 / Math.max(0.25, currentDistDL);
  const drawRadius = Math.max(3, Math.min(52, refRadius * relativeSize));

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
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Sin luz solar', targetX, Math.min(h - 30, targetY + drawRadius + 16));
    return;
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
  } else if (phase.illum > 0.05) {
    const glowAlpha = 0.28 * phase.illum;
    const glow = ctx.createRadialGradient(
      targetX,
      targetY,
      drawRadius * 0.6,
      targetX,
      targetY,
      drawRadius * 2.1
    );
    glow.addColorStop(0, `rgba(203, 213, 225, ${glowAlpha.toFixed(2)})`);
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
  discGrad.addColorStop(0, '#f8fafc');
  discGrad.addColorStop(0.7, '#cbd5e1');
  discGrad.addColorStop(1, '#64748b');

  drawPhasedDisc(ctx, targetX, targetY, drawRadius, phase.illum, phase.isWaxing, discGrad, '#0b1120');

  ctx.fillStyle = '#e2e8f0';
  const label =
    state.status === OrbitStatus.Ruptured
      ? 'Escapando al espacio'
      : phase.isSolarEclipse
        ? 'Eclipse Solar'
        : 'Luna simulada';
  ctx.fillText(label, targetX, Math.min(h - 30, targetY + drawRadius + 16));
}
