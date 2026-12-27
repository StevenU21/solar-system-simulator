import * as THREE from 'three';
import { createSeededRandom } from '../../utils/random';

export interface DynamicEarthSurface {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
}

export interface EarthImpactScar {
  u: number;
  v: number;
  years: number;
  sootIntensity: number;
}

export interface EarthSurfaceVisualState {
  readonly waterPresence: number;
  readonly vegetation: number;
  readonly cloudFactor?: number;
  readonly floodLevel?: number;
}

interface ContinentPatch {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
}

const EARTH_CONTINENT_PATCHES: readonly ContinentPatch[] = (() => {
  const rand = createSeededRandom(42);
  const patches: ContinentPatch[] = [];
  for (let i = 0; i < 42; i++) {
    patches.push({
      x: rand(),
      y: 0.14 + rand() * 0.72,
      rx: 0.04 + rand() * 0.11,
      ry: 0.03 + rand() * 0.09,
      rot: rand() * Math.PI
    });
  }
  return patches;
})();

export function createDynamicEarthSurface(): DynamicEarthSurface {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Could not acquire 2D canvas context for Earth texture');
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return { canvas, context, texture };
}

export function renderDynamicEarthTexture(
  surface: DynamicEarthSurface,
  iceCover: number,
  heatFactor: number,
  dustFactor: number,
  impactScar?: EarthImpactScar,
  surfaceState?: EarthSurfaceVisualState
): void {
  const { canvas, context: ctx, texture } = surface;
  const w = canvas.width;
  const h = canvas.height;
  const effectiveDust = Math.max(dustFactor, impactScar ? impactScar.sootIntensity : 0);
  const waterPresence = Math.max(0, Math.min(1, surfaceState ? surfaceState.waterPresence : 1));
  const vegetation = Math.max(0, Math.min(1, surfaceState ? surfaceState.vegetation : 1));
  const floodLevel = Math.max(0, Math.min(1, surfaceState?.floodLevel ?? 0));

  const wetR = (11 + heatFactor * 145 - floodLevel * 6) * (1 - effectiveDust * 0.28) + effectiveDust * 28;
  const wetG = (58 + heatFactor * 38 - floodLevel * 20) * (1 - effectiveDust * 0.34) + effectiveDust * 22;
  const wetB = (135 - heatFactor * 95 + floodLevel * 18) * (1 - effectiveDust * 0.38) + effectiveDust * 16;
  const dryR = 48 + heatFactor * 95 + effectiveDust * 22;
  const dryG = 44 + heatFactor * 36 + effectiveDust * 14;
  const dryB = 46 - heatFactor * 16 + effectiveDust * 8;
  const oceanR = Math.max(0, Math.round(dryR + (wetR - dryR) * waterPresence));
  const oceanG = Math.max(0, Math.round(dryG + (wetG - dryG) * waterPresence));
  const oceanB = Math.max(0, Math.min(255, Math.round(dryB + (wetB - dryB) * waterPresence)));
  ctx.fillStyle = `rgb(${oceanR},${oceanG},${oceanB})`;
  ctx.fillRect(0, 0, w, h);

  const lushR = 38 + heatFactor * 140 + effectiveDust * 52;
  const lushG = Math.max(24, 125 - heatFactor * 32 - effectiveDust * 52);
  const lushB = Math.max(18, 62 - heatFactor * 28 - effectiveDust * 14);
  const barrenR = 88 + heatFactor * 90 + effectiveDust * 26;
  const barrenG = 78 + heatFactor * 28 + effectiveDust * 14;
  const barrenB = Math.max(22, 70 - heatFactor * 22 + effectiveDust * 6);
  const landR = Math.round(barrenR + (lushR - barrenR) * vegetation);
  const landG = Math.round(barrenG + (lushG - barrenG) * vegetation);
  const landB = Math.round(barrenB + (lushB - barrenB) * vegetation);
  ctx.fillStyle = `rgb(${landR},${Math.max(24, landG)},${Math.max(18, landB)})`;

  const landScale = Math.max(0, 1 - floodLevel);
  if (landScale > 0.02) {
    for (const patch of EARTH_CONTINENT_PATCHES) {
      ctx.save();
      ctx.translate(patch.x * w, patch.y * h);
      ctx.rotate(patch.rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, patch.rx * w * landScale, patch.ry * h * landScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  if (waterPresence < 0.45 && iceCover < 0.6) {
    const rockMask = Math.max(0, Math.min(1, (1 - waterPresence) * (1 - iceCover * 0.8)));
    const randRock = createSeededRandom(73);
    for (let i = 0; i < 48; i++) {
      const rx = randRock() * w;
      const ry = (0.06 + randRock() * 0.88) * h;
      const rr = 3 + randRock() * 14;
      const isDark = i % 2 === 0;
      const alpha = rockMask * (0.18 + randRock() * 0.24);
      ctx.fillStyle = isDark
        ? `rgba(34, 30, 29, ${alpha.toFixed(3)})`
        : `rgba(128, 114, 102, ${(alpha * 0.72).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx.fill();
      if (rr > 8 && i % 3 === 0) {
        ctx.strokeStyle = `rgba(146, 132, 118, ${(alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }
    }
  }

  if (waterPresence < 0.15 && iceCover < 0.2) {
    const dryMask = Math.max(0, Math.min(1, (0.15 - waterPresence) / 0.15));
    const randDry = createSeededRandom(191);
    for (let i = 0; i < 26; i++) {
      let x = randDry() * w;
      let y = (0.12 + randDry() * 0.76) * h;
      let angle = randDry() * Math.PI * 2;
      const segments = 3 + Math.floor(randDry() * 4);
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < segments; s++) {
        angle += (randDry() - 0.5) * 0.95;
        const len = 8 + randDry() * 18;
        x += Math.cos(angle) * len;
        y += Math.sin(angle) * len;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(38, 28, 22, ${(dryMask * (0.28 + randDry() * 0.22)).toFixed(3)})`;
      ctx.lineWidth = 0.9 + randDry() * 1.1;
      ctx.stroke();
      ctx.strokeStyle = `rgba(162, 134, 108, ${(dryMask * 0.18).toFixed(3)})`;
      ctx.lineWidth = 0.55;
      ctx.stroke();
    }
    for (let i = 0; i < 14; i++) {
      const bx = randDry() * w;
      const by = (0.16 + randDry() * 0.68) * h;
      const br = 8 + randDry() * 20;
      ctx.strokeStyle = `rgba(148, 120, 96, ${(dryMask * 0.22).toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(bx, by, br, br * 0.62, randDry() * Math.PI, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  if (impactScar) {
    const cx = impactScar.u * w;
    const cy = impactScar.v * h;
    const moltenHeat = Math.exp(-impactScar.years / 3.5);
    const ashFade = Math.max(0.28, Math.exp(-impactScar.years / 42));
    const offsets = cx < 60 ? [0, w] : cx > w - 60 ? [0, -w] : [0];

    for (const dx of offsets) {
      const px = cx + dx;
      const haloGrad = ctx.createRadialGradient(px, cy, 4, px, cy, 46);
      haloGrad.addColorStop(0, `rgba(28, 22, 18, ${(0.88 * ashFade).toFixed(3)})`);
      haloGrad.addColorStop(0.45, `rgba(48, 36, 26, ${(0.56 * ashFade).toFixed(3)})`);
      haloGrad.addColorStop(1, 'rgba(28, 22, 18, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(px, cy, 46, 0, Math.PI * 2);
      ctx.fill();

      const randRays = createSeededRandom(6600);
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + (randRays() - 0.5) * 0.35;
        const len = 18 + randRays() * 30;
        const rayGrad = ctx.createLinearGradient(
          px,
          cy,
          px + Math.cos(ang) * len,
          cy + Math.sin(ang) * len
        );
        rayGrad.addColorStop(0, `rgba(115, 96, 78, ${(0.72 * ashFade).toFixed(3)})`);
        rayGrad.addColorStop(1, 'rgba(60, 48, 38, 0)');
        ctx.strokeStyle = rayGrad;
        ctx.lineWidth = 1.6 + randRays() * 2.4;
        ctx.beginPath();
        ctx.moveTo(px + Math.cos(ang) * 9, cy + Math.sin(ang) * 9);
        ctx.lineTo(px + Math.cos(ang) * len, cy + Math.sin(ang) * len);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(22, 20, 22, 0.92)';
      ctx.beginPath();
      ctx.arc(px, cy, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(148, 138, 126, ${(0.65 * ashFade).toFixed(3)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(px, cy, 16, 0, Math.PI * 2);
      ctx.stroke();

      if (moltenHeat > 0.02) {
        const meltGrad = ctx.createRadialGradient(px, cy, 0, px, cy, 15);
        meltGrad.addColorStop(0, `rgba(255, 220, 120, ${moltenHeat.toFixed(3)})`);
        meltGrad.addColorStop(0.5, `rgba(234, 88, 12, ${(0.8 * moltenHeat).toFixed(3)})`);
        meltGrad.addColorStop(1, 'rgba(180, 45, 10, 0)');
        ctx.fillStyle = meltGrad;
        ctx.beginPath();
        ctx.arc(px, cy, 15, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (impactScar.years < 4.5) {
      const fireFade = Math.exp(-impactScar.years / 2.2);
      const randFire = createSeededRandom(6619);
      for (let i = 0; i < 18; i++) {
        const patch = EARTH_CONTINENT_PATCHES[Math.floor(randFire() * EARTH_CONTINENT_PATCHES.length)];
        const fx = (patch.x + (randFire() - 0.5) * 0.08) * w;
        const fy = (patch.y + (randFire() - 0.5) * 0.06) * h;
        const fr = 1.6 + randFire() * 2.2;
        ctx.fillStyle = `rgba(255, 130, 35, ${(fireFade * (0.55 + randFire() * 0.45)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  if (iceCover > 0.01) {
    const capH = Math.min(h * 0.52, iceCover * h * 0.54);
    const topGrad = ctx.createLinearGradient(0, 0, 0, capH);
    topGrad.addColorStop(0, 'rgba(241, 249, 255, 0.98)');
    topGrad.addColorStop(0.75, 'rgba(224, 242, 254, 0.92)');
    topGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, capH);

    const botGrad = ctx.createLinearGradient(0, h, 0, h - capH);
    botGrad.addColorStop(0, 'rgba(241, 249, 255, 0.98)');
    botGrad.addColorStop(0.75, 'rgba(224, 242, 254, 0.92)');
    botGrad.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, h - capH, w, capH);

    if (iceCover > 0.9) {
      ctx.fillStyle = `rgba(224, 242, 254, ${Math.min(0.92, (iceCover - 0.85) * 6)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  texture.needsUpdate = true;
}

export function createEarthCloudSurface(): DynamicEarthSurface {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Could not acquire 2D canvas context for Earth clouds texture');
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return { canvas, context, texture };
}

export function renderEarthCloudTexture(
  surface: DynamicEarthSurface,
  cloudFactor: number,
  dustFactor: number,
  bandingFactor: number,
  dustTint: number,
  heatFactor: number
): void {
  const { canvas, context: ctx, texture } = surface;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (cloudFactor <= 0.03) {
    texture.needsUpdate = true;
    return;
  }

  const band = Math.max(0, Math.min(1, bandingFactor));
  const dust = Math.max(0, Math.min(1, dustTint));
  const heat = Math.max(0, Math.min(1, heatFactor));
  const randC = createSeededRandom(101);
  const baseAlpha =
    dustFactor > 0.12
      ? Math.min(0.86, (0.34 + dustFactor * 0.46) * cloudFactor)
      : dust > 0.4
        ? Math.min(0.72, (0.28 + dust * 0.34) * cloudFactor)
        : Math.min(0.68, (0.24 + (1 - heat) * 0.16) * cloudFactor);

  const cloudCount = Math.round(38 * Math.min(1.85, Math.max(0.45, cloudFactor)));
  const bandCenters = [0.16, 0.3, 0.44, 0.56, 0.7, 0.84];
  const rCol = dustFactor > 0.12 ? 74 : dust > 0.4 ? 214 : 255;
  const gCol = dustFactor > 0.12 ? 62 : dust > 0.4 ? 162 : Math.round(255 - heat * 18);
  const bCol = dustFactor > 0.12 ? 54 : dust > 0.4 ? 112 : Math.round(255 - heat * 36);

  for (let i = 0; i < cloudCount; i++) {
    const cx = randC() * w;
    const rawY = randC();
    const targetBelt = bandCenters[i % bandCenters.length];
    const cy = (rawY * (1 - band * 0.72) + targetBelt * (band * 0.72)) * h;
    const rx = (16 + randC() * 38) * (1 + band * 2.3);
    const ry = (3.2 + randC() * 6.8) * (1 - band * 0.42);
    const offsets = cx < rx + 8 ? [0, w] : cx > w - (rx + 8) ? [0, -w] : [0];
    const outerAlpha = baseAlpha * 0.46;
    const innerAlpha = baseAlpha * 0.78;

    for (const dx of offsets) {
      ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${outerAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(cx + dx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${innerAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(cx + dx, cy, rx * 0.62, ry * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  texture.needsUpdate = true;
}

export function renderPostCollisionEarthTexture(
  surface: DynamicEarthSurface,
  magmaFactor: number,
  iceCover: number,
  liquidWater: number,
  lifeProb: number
): void {
  const { canvas, context: ctx, texture } = surface;
  const w = canvas.width;
  const h = canvas.height;
  const m = Math.max(0, Math.min(1, magmaFactor));

  const crustR = Math.round(30 + m * 16);
  const crustG = Math.round(33 - m * 5);
  const crustB = Math.round(40 - m * 14);
  ctx.fillStyle = `rgb(${crustR},${crustG},${crustB})`;
  ctx.fillRect(0, 0, w, h);

  const randBasalt = createSeededRandom(57);
  for (let i = 0; i < 65; i++) {
    const x = randBasalt() * w;
    const y = randBasalt() * h;
    const r = 6 + randBasalt() * 24;
    const shade = 20 + Math.floor(randBasalt() * 28);
    ctx.fillStyle = `rgba(${shade}, ${shade + 2}, ${shade + 6}, 0.45)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (liquidWater > 0.03) {
    const waterAlpha = Math.min(0.92, liquidWater * 1.15);
    ctx.fillStyle = `rgba(15, 72, 112, ${waterAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);

    const vegBlend = Math.max(0, Math.min(1, (lifeProb - 5) / 55));
    const landR = Math.round(44 - vegBlend * 4);
    const landG = Math.round(46 + vegBlend * 78);
    const landB = Math.round(52 + vegBlend * 12);
    const landFill = `rgb(${landR}, ${landG}, ${landB})`;

    const randHighlands = createSeededRandom(42);
    for (let i = 0; i < 36; i++) {
      ctx.save();
      ctx.translate(randHighlands() * w, (0.14 + randHighlands() * 0.72) * h);
      ctx.rotate(randHighlands() * Math.PI);
      const rx = (0.04 + randHighlands() * 0.09) * w;
      const ry = (0.03 + randHighlands() * 0.07) * h;
      ctx.fillStyle = landFill;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const randClouds = createSeededRandom(101);
    ctx.fillStyle = `rgba(226, 236, 245, ${(0.12 + liquidWater * 0.22).toFixed(3)})`;
    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      ctx.ellipse(
        randClouds() * w,
        randClouds() * h,
        18 + randClouds() * 42,
        3 + randClouds() * 7,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  if (m > 0.005) {
    const randPools = createSeededRandom(49);
    for (let i = 0; i < 48; i++) {
      const x = randPools() * w;
      const y = randPools() * h;
      const r = 12 + randPools() * 34;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      const alpha = m * 0.65 * (0.45 + randPools() * 0.55);
      grad.addColorStop(
        0,
        `rgba(255, ${Math.round(105 + m * 115)}, ${Math.round(25 + m * 40)}, ${alpha.toFixed(3)})`
      );
      grad.addColorStop(
        0.55,
        `rgba(217, ${Math.round(52 + m * 40)}, 10, ${(alpha * 0.5).toFixed(3)})`
      );
      grad.addColorStop(1, 'rgba(120, 20, 10, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const randCracks = createSeededRandom(73);
    for (let i = 0; i < 62; i++) {
      let x = randCracks() * w;
      let y = randCracks() * h;
      let angle = randCracks() * Math.PI * 2;
      const segments = 5 + Math.floor(randCracks() * 7);

      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let s = 0; s < segments; s++) {
        angle += (randCracks() - 0.5) * 1.1;
        const len = 10 + randCracks() * 20;
        x += Math.cos(angle) * len;
        y += Math.sin(angle) * len;
        ctx.lineTo(x, y);
      }

      ctx.strokeStyle = `rgba(234, 88, 12, ${(m * 0.85).toFixed(3)})`;
      ctx.lineWidth = 1.6 + m * 2.4;
      ctx.stroke();

      ctx.strokeStyle = `rgba(254, ${Math.round(150 + m * 95)}, ${Math.round(50 + m * 90)}, ${(m * 0.95).toFixed(3)})`;
      ctx.lineWidth = 0.7 + m * 1.2;
      ctx.stroke();
    }
  }

  if (iceCover > 0.02) {
    const capH = Math.min(h * 0.52, iceCover * h * 0.54);
    const topGrad = ctx.createLinearGradient(0, 0, 0, capH);
    topGrad.addColorStop(0, 'rgba(226, 238, 248, 0.95)');
    topGrad.addColorStop(0.75, 'rgba(203, 224, 242, 0.86)');
    topGrad.addColorStop(1, 'rgba(203, 224, 242, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, capH);

    const botGrad = ctx.createLinearGradient(0, h, 0, h - capH);
    botGrad.addColorStop(0, 'rgba(226, 238, 248, 0.95)');
    botGrad.addColorStop(0.75, 'rgba(203, 224, 242, 0.86)');
    botGrad.addColorStop(1, 'rgba(203, 224, 242, 0)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, h - capH, w, capH);

    if (iceCover > 0.88) {
      ctx.fillStyle = `rgba(214, 230, 245, ${Math.min(0.88, (iceCover - 0.82) * 5)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  texture.needsUpdate = true;
}
