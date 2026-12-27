import * as THREE from 'three';
import { SolarPlanetConfig } from '../../types/simulation';
import { createSeededRandom } from '../../utils/random';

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

export function createSolarPlanetTexture(config: SolarPlanetConfig): THREE.CanvasTexture {
  const width = 256;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(`Could not acquire 2D canvas context for ${config.name} texture`);
  }

  let seed = 701;
  for (let i = 0; i < config.name.length; i++) {
    seed += config.name.charCodeAt(i) * (i + 13);
  }
  const rand = createSeededRandom(seed);

  switch (config.surfaceStyle) {
    case 'cratered': {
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
      break;
    }
    case 'hazy': {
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
      break;
    }
    case 'rust': {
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
      break;
    }
    case 'banded': {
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
      break;
    }
    case 'golden_gas': {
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
      break;
    }
    case 'cyan_ice': {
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
      break;
    }
    case 'deep_ice': {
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
      break;
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
