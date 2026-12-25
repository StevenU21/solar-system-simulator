import { PHYSICS_CONSTANTS } from '../config/constants';
import { OrbitStatus } from '../config/enums';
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
  nightFill: string
): void {
  ctx.fillStyle = nightFill;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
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

  const skyGlowAlpha =
    state.status === OrbitStatus.Collided ? 0.35 : 0.04 + phase.illum * 0.22;
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, '#05070b');
  skyGrad.addColorStop(0.7, `rgba(10, 14, 21, ${(0.95 - skyGlowAlpha * 0.3).toFixed(2)})`);
  skyGrad.addColorStop(1, '#111827');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  const randStar = createSeededRandom(777);
  const starAlpha = Math.max(0.28, 0.85 - phase.illum * 0.45);
  ctx.fillStyle = `rgba(255,255,255,${starAlpha.toFixed(2)})`;
  for (let i = 0; i < 48; i++) {
    ctx.fillRect(randStar() * w, randStar() * (h - 26), 1.2, 1.2);
  }

  ctx.fillStyle = '#05070b';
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
  refGrad.addColorStop(0, '#e2e8f0');
  refGrad.addColorStop(1, '#94a3b8');
  drawPhasedDisc(ctx, refX, refY, refRadius, phase.illum, phase.isWaxing, refGrad, '#0f172a');

  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Luna ref. (0.52°)', refX, refY + refRadius + 16);

  const targetX = w * 0.70;
  const targetY = h * 0.45;

  if (state.status === OrbitStatus.Collided) {
    const glow = ctx.createRadialGradient(targetX, targetY, 4, targetX, targetY, 48);
    glow.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
    glow.addColorStop(0.45, 'rgba(249, 115, 22, 0.65)');
    glow.addColorStop(1, 'rgba(220, 38, 38, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(targetX, targetY, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fca5a5';
    ctx.fillText('Anillo incandescente de escombros', targetX, h - 34);
    return;
  }

  const currentDistKm = Math.max(12000, telemetry.currentDistanceKm);
  const currentDistDL = currentDistKm / PHYSICS_CONSTANTS.LUNAR_DISTANCE_KM;
  const bodyRadiusKm = state.twinActive
    ? state.twinRadius * PHYSICS_CONSTANTS.EARTH_RADIUS_KM
    : PHYSICS_CONSTANTS.MOON_RADIUS_KM;
  const relativeSize =
    bodyRadiusKm / PHYSICS_CONSTANTS.MOON_RADIUS_KM / Math.max(0.25, currentDistDL);
  const drawRadius = Math.max(3, Math.min(52, refRadius * relativeSize));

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
    const glowAlpha = (state.twinActive ? 0.48 : 0.28) * phase.illum;
    const glow = ctx.createRadialGradient(
      targetX,
      targetY,
      drawRadius * 0.6,
      targetX,
      targetY,
      drawRadius * 2.1
    );
    const inner = state.twinActive
      ? `rgba(56, 189, 248, ${glowAlpha.toFixed(2)})`
      : `rgba(203, 213, 225, ${glowAlpha.toFixed(2)})`;
    glow.addColorStop(0, inner);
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
  if (state.twinActive) {
    discGrad.addColorStop(0, '#bae6fd');
    discGrad.addColorStop(0.5, '#0ea5e9');
    discGrad.addColorStop(1, '#0f766e');
  } else {
    discGrad.addColorStop(0, '#f8fafc');
    discGrad.addColorStop(0.7, '#cbd5e1');
    discGrad.addColorStop(1, '#64748b');
  }

  const nightFill = state.twinActive ? '#061527' : '#0b1120';
  drawPhasedDisc(ctx, targetX, targetY, drawRadius, phase.illum, phase.isWaxing, discGrad, nightFill);

  ctx.fillStyle = '#e2e8f0';
  const label =
    state.status === OrbitStatus.Ruptured
      ? 'Escapando al espacio'
      : phase.isSolarEclipse
        ? 'Eclipse Solar'
        : state.twinActive
          ? 'Tierra Extra'
          : 'Luna simulada';
  ctx.fillText(label, targetX, Math.min(h - 30, targetY + drawRadius + 16));
}
