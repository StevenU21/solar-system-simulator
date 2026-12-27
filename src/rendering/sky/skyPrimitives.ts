import { TelemetrySnapshot } from '../../types/simulation';

export function drawPhasedDisc(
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

export function drawHorizonSilhouette(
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

export function drawCrispCaption(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string
): void {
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
}

export interface MoonComparisonParams {
  w: number;
  h: number;
  telemetry: TelemetrySnapshot;
  isCollided: boolean;
  noSunlight: boolean;
  approachGlow: number;
}

export interface MoonComparisonLayout {
  refX: number;
  refY: number;
  refRadius: number;
  targetX: number;
  targetY: number;
  drawRadius: number;
  showRefMoon: boolean;
  brightnessMult: number;
}

export function drawMoonComparison(
  ctx: CanvasRenderingContext2D,
  params: MoonComparisonParams
): MoonComparisonLayout {
  const { w, h, telemetry, isCollided, noSunlight, approachGlow } = params;
  const phase = telemetry.phase;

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

  return {
    refX,
    refY,
    refRadius,
    targetX,
    targetY,
    drawRadius,
    showRefMoon,
    brightnessMult
  };
}
