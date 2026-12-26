import * as THREE from 'three';
import { createSeededRandom } from '../utils/random';

export interface DynamicEarthSurface {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  texture: THREE.CanvasTexture;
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
  dustFactor: number
): void {
  const { canvas, context: ctx, texture } = surface;
  const w = canvas.width;
  const h = canvas.height;

  const oceanR = Math.round(11 + heatFactor * 145);
  const oceanG = Math.round(58 + heatFactor * 38);
  const oceanB = Math.round(135 - heatFactor * 95);
  ctx.fillStyle = `rgb(${oceanR},${oceanG},${oceanB})`;
  ctx.fillRect(0, 0, w, h);

  const landR = Math.round(38 + heatFactor * 140 + dustFactor * 55);
  const landG = Math.round(125 - heatFactor * 32 - dustFactor * 40);
  const landB = Math.round(62 - heatFactor * 28 + dustFactor * 18);
  ctx.fillStyle = `rgb(${landR},${landG},${landB})`;

  for (const patch of EARTH_CONTINENT_PATCHES) {
    ctx.save();
    ctx.translate(patch.x * w, patch.y * h);
    ctx.rotate(patch.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, patch.rx * w, patch.ry * h, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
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

  const randC = createSeededRandom(101);
  const cloudColor =
    dustFactor > 0.2
      ? `rgba(148, 138, 128, ${(0.28 + dustFactor * 0.45).toFixed(2)})`
      : `rgba(255, 255, 255, ${(0.22 + (1 - heatFactor) * 0.14).toFixed(2)})`;
  ctx.fillStyle = cloudColor;
  for (let i = 0; i < 36; i++) {
    const cx = randC() * w;
    const cy = randC() * h;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 18 + randC() * 42, 3 + randC() * 7, 0, 0, Math.PI * 2);
    ctx.fill();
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
