import * as THREE from 'three';
import { createSeededRandom } from '../utils/random';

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
  readonly cloudFactor: number;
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
  const cloudFactor = Math.max(0, Math.min(1.85, surfaceState ? surfaceState.cloudFactor : 1));

  const wetR = (11 + heatFactor * 145) * (1 - effectiveDust * 0.28) + effectiveDust * 28;
  const wetG = (58 + heatFactor * 38) * (1 - effectiveDust * 0.34) + effectiveDust * 22;
  const wetB = (135 - heatFactor * 95) * (1 - effectiveDust * 0.38) + effectiveDust * 16;
  const dryR = 48 + heatFactor * 95 + effectiveDust * 22;
  const dryG = 44 + heatFactor * 36 + effectiveDust * 14;
  const dryB = 46 - heatFactor * 16 + effectiveDust * 8;
  const oceanR = Math.round(dryR + (wetR - dryR) * waterPresence);
  const oceanG = Math.round(dryG + (wetG - dryG) * waterPresence);
  const oceanB = Math.round(dryB + (wetB - dryB) * waterPresence);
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

  for (const patch of EARTH_CONTINENT_PATCHES) {
    ctx.save();
    ctx.translate(patch.x * w, patch.y * h);
    ctx.rotate(patch.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, patch.rx * w, patch.ry * h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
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

  if (cloudFactor > 0.04) {
    const randC = createSeededRandom(101);
    const cloudAlpha =
      effectiveDust > 0.12
        ? Math.min(0.88, (0.32 + effectiveDust * 0.48) * cloudFactor)
        : Math.min(0.62, (0.22 + (1 - heatFactor) * 0.14) * cloudFactor);
    const cloudColor =
      effectiveDust > 0.12
        ? `rgba(58, 52, 48, ${cloudAlpha.toFixed(2)})`
        : `rgba(255, 255, 255, ${cloudAlpha.toFixed(2)})`;
    const cloudCount = Math.round(36 * Math.min(1.85, Math.max(0.5, cloudFactor)));
    ctx.fillStyle = cloudColor;
    for (let i = 0; i < cloudCount; i++) {
      const cx = randC() * w;
      const cy = randC() * h;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 18 + randC() * 42, 3 + randC() * 7, 0, 0, Math.PI * 2);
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

export function createPlanetTexture(kind: 'moon' | 'sun'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(`Could not acquire 2D canvas context for ${kind} texture`);
  }

  const rand = createSeededRandom(kind === 'moon' ? 303 : 555);

  if (kind === 'moon') {
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = 'rgba(71, 85, 105, 0.55)';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.arc(rand() * 512, rand() * 256, 15 + rand() * 35, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 95; i++) {
      const x = rand() * 512;
      const y = rand() * 256;
      const r = 2 + rand() * 10;
      ctx.fillStyle = 'rgba(51, 65, 85, 0.45)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#d8d8de');
    grad.addColorStop(0.28, '#ededf2');
    grad.addColorStop(0.5, '#ffffff');
    grad.addColorStop(0.72, '#ededf2');
    grad.addColorStop(1, '#cfcfd6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    for (let i = 0; i < 6; i++) {
      const bandY = 30 + rand() * 196;
      const bandH = 12 + rand() * 26;
      const bandGrad = ctx.createLinearGradient(0, bandY - bandH, 0, bandY + bandH);
      bandGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      bandGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.24)');
      bandGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, bandY - bandH, 512, bandH * 2);
    }

    for (let i = 0; i < 220; i++) {
      const x = rand() * 512;
      const y = rand() * 256;
      const r = 8 + rand() * 26;
      const isHot = rand() > 0.42;
      const cellGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
      if (isHot) {
        cellGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.16 + rand() * 0.16).toFixed(3)})`);
        cellGrad.addColorStop(0.55, `rgba(235, 235, 240, ${(0.08 + rand() * 0.08).toFixed(3)})`);
        cellGrad.addColorStop(1, 'rgba(235, 235, 240, 0)');
      } else {
        cellGrad.addColorStop(0, `rgba(148, 148, 158, ${(0.14 + rand() * 0.12).toFixed(3)})`);
        cellGrad.addColorStop(0.6, `rgba(120, 120, 130, ${(0.07 + rand() * 0.06).toFixed(3)})`);
        cellGrad.addColorStop(1, 'rgba(120, 120, 130, 0)');
      }
      ctx.fillStyle = cellGrad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createGlowSpriteTexture(
  innerColor: string,
  outerColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for glow texture');
  }

  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.4, outerColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createStarDotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for star dot texture');
  }

  const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.78)');
  grad.addColorStop(0.62, 'rgba(210, 228, 255, 0.18)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createSolarCoronaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for solar corona texture');
  }

  const cx = 128;
  const cy = 128;
  const baseGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, 126);
  baseGrad.addColorStop(0, 'rgba(255, 250, 220, 0.92)');
  baseGrad.addColorStop(0.26, 'rgba(253, 224, 130, 0.45)');
  baseGrad.addColorStop(0.55, 'rgba(249, 138, 42, 0.14)');
  baseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 256, 256);

  const rand = createSeededRandom(612);
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2 + (rand() - 0.5) * 0.12;
    const length = 72 + rand() * 52;
    const width = 4 + rand() * 11;
    const alpha = 0.04 + rand() * 0.11;
    ctx.save();
    ctx.rotate(angle);
    const rayGrad = ctx.createLinearGradient(0, 0, length, 0);
    rayGrad.addColorStop(0, `rgba(255, 240, 180, ${alpha.toFixed(3)})`);
    rayGrad.addColorStop(0.5, `rgba(251, 166, 72, ${(alpha * 0.45).toFixed(3)})`);
    rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(10, -width * 0.35);
    ctx.lineTo(length, -width * 0.08);
    ctx.lineTo(length, width * 0.08);
    ctx.lineTo(10, width * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createDebrisRingTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for debris ring texture');
  }

  const cx = size / 2;
  const cy = size / 2;
  const rand = createSeededRandom(314);
  ctx.clearRect(0, 0, size, size);

  for (let i = 0; i < 64; i++) {
    const r = 46 + (i / 64) * 80;
    const gap = rand() < 0.14 ? 0.15 : 1.0;
    const alpha = (0.18 + rand() * 0.52) * gap;
    const shade = 185 + Math.floor(rand() * 70);
    ctx.strokeStyle = `rgba(${shade}, ${Math.max(130, shade - 18)}, ${Math.max(115, shade - 35)}, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1.6 + rand() * 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createPhotonRingTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for photon ring texture');
  }

  const c = size / 2;
  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(c, c, c * 0.3, c, c, c);
  grad.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  grad.addColorStop(0.18, 'rgba(0, 0, 0, 0)');
  grad.addColorStop(0.28, 'rgba(255, 244, 204, 0.92)');
  grad.addColorStop(0.34, 'rgba(255, 210, 125, 0.95)');
  grad.addColorStop(0.45, 'rgba(249, 115, 22, 0.42)');
  grad.addColorStop(0.7, 'rgba(194, 65, 12, 0.12)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createAccretionDiskTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for accretion disk texture');
  }

  const c = size / 2;
  const rand = createSeededRandom(907);
  ctx.clearRect(0, 0, size, size);

  const baseGrad = ctx.createRadialGradient(c, c, c * 0.34, c, c, c * 0.99);
  baseGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  baseGrad.addColorStop(0.08, 'rgba(255, 237, 194, 0.92)');
  baseGrad.addColorStop(0.24, 'rgba(251, 146, 60, 0.72)');
  baseGrad.addColorStop(0.55, 'rgba(217, 70, 15, 0.38)');
  baseGrad.addColorStop(0.84, 'rgba(124, 45, 18, 0.14)');
  baseGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.99, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 46; i++) {
    const t = i / 46;
    const r = c * (0.37 + t * 0.56);
    const arcStart = rand() * Math.PI * 2;
    const arcLen = Math.PI * (0.45 + rand() * 1.15);
    const g = Math.round(215 - t * 115 + (rand() - 0.5) * 30);
    const b = Math.round(145 - t * 120);
    const alpha = (0.14 + rand() * 0.28) * (1 - t * 0.65);
    ctx.strokeStyle = `rgba(255, ${Math.max(55, g)}, ${Math.max(15, b)}, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 1.4 + rand() * 2.8;
    ctx.beginPath();
    ctx.arc(c, c, r, arcStart, arcStart + arcLen);
    ctx.stroke();
  }

  ctx.globalCompositeOperation = 'destination-out';
  const innerCut = ctx.createRadialGradient(c, c, c * 0.31, c, c, c * 0.37);
  innerCut.addColorStop(0, 'rgba(0, 0, 0, 1)');
  innerCut.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = innerCut;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createSolarPlanetTexture(planetName: string): THREE.CanvasTexture {
  const width = 256;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(`Could not acquire 2D canvas context for ${planetName} texture`);
  }

  let seed = 701;
  for (let i = 0; i < planetName.length; i++) {
    seed += planetName.charCodeAt(i) * (i + 13);
  }
  const rand = createSeededRandom(seed);

  if (planetName === 'Mercurio') {
    ctx.fillStyle = '#9ca3af';
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(120, 113, 108, 0.35)' : 'rgba(214, 211, 209, 0.25)';
      ctx.beginPath();
      ctx.arc(rand() * width, rand() * height, 4 + rand() * 14, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 65; i++) {
      const x = rand() * width;
      const y = rand() * height;
      const r = 1.5 + rand() * 5.5;
      ctx.fillStyle = 'rgba(68, 64, 60, 0.45)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(231, 229, 228, 0.32)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
  } else if (planetName === 'Venus') {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#d6b472');
    grad.addColorStop(0.5, '#f4d58d');
    grad.addColorStop(1, '#c9a25e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 24; i++) {
      const y = rand() * height;
      const h = 4 + rand() * 10;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 245, 214, 0.28)' : 'rgba(180, 128, 56, 0.24)';
      ctx.beginPath();
      ctx.ellipse(rand() * width, y, 45 + rand() * 70, h, (rand() - 0.5) * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (planetName === 'Marte') {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#b4532a');
    grad.addColorStop(0.5, '#d96b38');
    grad.addColorStop(1, '#9c4221');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 28; i++) {
      ctx.fillStyle = rand() > 0.45 ? 'rgba(124, 45, 18, 0.38)' : 'rgba(234, 152, 92, 0.28)';
      ctx.beginPath();
      ctx.ellipse(rand() * width, 16 + rand() * (height - 32), 10 + rand() * 34, 6 + rand() * 14, (rand() - 0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
    ctx.fillRect(0, 0, width, 7);
    ctx.fillRect(0, height - 6, width, 6);
  } else if (planetName === 'Júpiter') {
    const bands = [
      '#9c7a5b', '#e6d3b3', '#b86f47', '#f0dec0', '#c78c56',
      '#e9d9be', '#a65e3a', '#f2e4cc', '#b87a4b', '#8d6e55'
    ];
    let y = 0;
    for (let i = 0; i < bands.length; i++) {
      const h = height / bands.length + (rand() - 0.5) * 4;
      ctx.fillStyle = bands[i];
      ctx.fillRect(0, y, width, h + 2);
      y += height / bands.length;
    }
    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 247, 237, 0.2)' : 'rgba(120, 53, 15, 0.16)';
      ctx.fillRect(rand() * width, rand() * height, 28 + rand() * 52, 1.5 + rand() * 3);
    }
    ctx.fillStyle = '#c2410c';
    ctx.beginPath();
    ctx.ellipse(width * 0.62, height * 0.64, 22, 11, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(254, 215, 170, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (planetName === 'Saturno') {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#9c8b63');
    grad.addColorStop(0.22, '#e2cf9f');
    grad.addColorStop(0.45, '#cfa866');
    grad.addColorStop(0.62, '#eddcb0');
    grad.addColorStop(0.82, '#bfa065');
    grad.addColorStop(1, '#8c7a56');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 250, 235, 0.18)' : 'rgba(133, 102, 48, 0.14)';
      ctx.fillRect(0, rand() * height, width, 2 + rand() * 4);
    }
  } else if (planetName === 'Urano') {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#9ae6f2');
    grad.addColorStop(0.45, '#67e8f9');
    grad.addColorStop(0.7, '#7dd3fc');
    grad.addColorStop(1, '#5ec4d9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = 'rgba(224, 242, 254, 0.14)';
      ctx.fillRect(0, rand() * height, width, 3 + rand() * 5);
    }
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#1e3a8a');
    grad.addColorStop(0.35, '#2563eb');
    grad.addColorStop(0.65, '#3b82f6');
    grad.addColorStop(1, '#1d4ed8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = rand() > 0.4 ? 'rgba(147, 197, 253, 0.22)' : 'rgba(23, 37, 84, 0.28)';
      ctx.fillRect(rand() * width, rand() * height, 36 + rand() * 68, 2 + rand() * 3.5);
    }
    ctx.fillStyle = 'rgba(15, 23, 72, 0.55)';
    ctx.beginPath();
    ctx.ellipse(width * 0.38, height * 0.58, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
