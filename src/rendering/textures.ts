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
    grad.addColorStop(0, '#f59e0b');
    grad.addColorStop(0.28, '#fbbf24');
    grad.addColorStop(0.5, '#fef3c7');
    grad.addColorStop(0.72, '#fbbf24');
    grad.addColorStop(1, '#d97706');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    for (let i = 0; i < 6; i++) {
      const bandY = 30 + rand() * 196;
      const bandH = 12 + rand() * 26;
      const bandGrad = ctx.createLinearGradient(0, bandY - bandH, 0, bandY + bandH);
      bandGrad.addColorStop(0, 'rgba(255, 247, 204, 0)');
      bandGrad.addColorStop(0.5, 'rgba(255, 247, 204, 0.22)');
      bandGrad.addColorStop(1, 'rgba(255, 247, 204, 0)');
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
        cellGrad.addColorStop(0, `rgba(255, 251, 224, ${(0.12 + rand() * 0.16).toFixed(3)})`);
        cellGrad.addColorStop(0.55, `rgba(253, 210, 90, ${(0.06 + rand() * 0.08).toFixed(3)})`);
        cellGrad.addColorStop(1, 'rgba(253, 210, 90, 0)');
      } else {
        cellGrad.addColorStop(0, `rgba(217, 95, 12, ${(0.1 + rand() * 0.12).toFixed(3)})`);
        cellGrad.addColorStop(0.6, `rgba(194, 65, 12, ${(0.05 + rand() * 0.05).toFixed(3)})`);
        cellGrad.addColorStop(1, 'rgba(194, 65, 12, 0)');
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
