import * as THREE from 'three';
import { createSeededRandom } from '../../utils/random';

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
