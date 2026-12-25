import * as THREE from 'three';
import { SOLAR_PLANETS } from '../config/catalogs';
import { CameraMode, OrbitStatus } from '../config/enums';
import { SimulationState } from '../types/simulation';
import { CollisionEffectsState } from './collisionEffects';
import { SceneContext } from './sceneSetup';

export interface LabelsOverlay {
  container: HTMLElement;
  sun: HTMLDivElement;
  earth: HTMLDivElement;
  earthText: HTMLSpanElement;
  moon: HTMLDivElement;
  protoMoon: HTMLDivElement;
  planets: Map<string, HTMLDivElement>;
}

const projectedVec = new THREE.Vector3();
const worldPosScratch = new THREE.Vector3();

function createLabelElement(
  text: string,
  dotClass: string,
  textClass: string
): { root: HTMLDivElement; textSpan: HTMLSpanElement } {
  const root = document.createElement('div');
  root.className = 'absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap';
  root.style.willChange = 'transform';
  root.style.display = 'none';

  const dot = document.createElement('span');
  dot.className = dotClass;

  const textSpan = document.createElement('span');
  textSpan.className = textClass;
  textSpan.textContent = text;

  root.appendChild(dot);
  root.appendChild(textSpan);
  return { root, textSpan };
}

export function createLabelsOverlay(container: HTMLElement): LabelsOverlay {
  container.innerHTML = '';

  const sun = createLabelElement(
    'Sol',
    'w-1.5 h-1.5 rounded-full bg-amber-300/90',
    'text-[10px] font-mono-tech text-amber-200/80 tracking-wider uppercase'
  );
  container.appendChild(sun.root);

  const earth = createLabelElement(
    'Tierra',
    'w-2 h-2 rounded-full border border-[#5eb8ff] bg-[#5eb8ff]/15',
    'text-[10px] font-mono-tech font-medium text-[#f1f5f9] tracking-wider uppercase'
  );
  container.appendChild(earth.root);

  const moon = createLabelElement(
    'Luna',
    'w-1.5 h-1.5 rounded-full border border-slate-300/80',
    'text-[10px] font-mono-tech text-slate-200 tracking-wider uppercase'
  );
  container.appendChild(moon.root);

  const protoMoon = createLabelElement(
    'Proto-Luna',
    'w-1.5 h-1.5 rounded-full border border-[#f4b860]/80',
    'text-[10px] font-mono-tech text-[#f4b860]/90 tracking-wider uppercase'
  );
  container.appendChild(protoMoon.root);

  const planets = new Map<string, HTMLDivElement>();
  for (const config of SOLAR_PLANETS) {
    const label = createLabelElement(
      config.name,
      'w-1 h-1 rounded-full bg-slate-300/70',
      'text-[10px] font-mono-tech text-slate-300 tracking-wider uppercase'
    );
    container.appendChild(label.root);
    planets.set(config.name, label.root);
  }

  return {
    container,
    sun: sun.root,
    earth: earth.root,
    earthText: earth.textSpan,
    moon: moon.root,
    protoMoon: protoMoon.root,
    planets
  };
}

function positionLabel(
  element: HTMLDivElement,
  worldPos: THREE.Vector3,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number,
  offsetY: number
): void {
  projectedVec.copy(worldPos);
  projectedVec.y += offsetY;
  projectedVec.project(camera);

  if (
    projectedVec.z < -1 ||
    projectedVec.z > 1 ||
    Math.abs(projectedVec.x) > 1.05 ||
    Math.abs(projectedVec.y) > 1.05
  ) {
    element.style.display = 'none';
    return;
  }

  const screenX = (projectedVec.x * 0.5 + 0.5) * width;
  const screenY = (-projectedVec.y * 0.5 + 0.5) * height;
  element.style.display = 'flex';
  element.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate(-50%, -135%)`;
}

export function updateLabelsOverlay(
  overlay: LabelsOverlay,
  ctx: SceneContext,
  effects: CollisionEffectsState,
  state: SimulationState
): void {
  if (!state.showLabels) {
    overlay.container.style.display = 'none';
    return;
  }

  overlay.container.style.display = 'block';
  const width = window.innerWidth;
  const height = window.innerHeight;
  const showSolarLabels = state.cameraMode !== CameraMode.Earth;

  if (showSolarLabels) {
    worldPosScratch.set(0, 0, 0);
    positionLabel(overlay.sun, worldPosScratch, ctx.camera, width, height, 11.5);
  } else {
    overlay.sun.style.display = 'none';
  }

  if (state.status === OrbitStatus.Collided) {
    if (state.climate.tempC > 525) {
      overlay.earthText.textContent = 'Tierra · Magma';
    } else if (state.climate.lifeProb >= 15) {
      overlay.earthText.textContent = 'Tierra · Renacida';
    } else if (state.climate.iceCover > 0.35) {
      overlay.earthText.textContent = 'Tierra · Helada';
    } else if (state.climate.liquidWater > 0.2) {
      overlay.earthText.textContent = 'Tierra · Primordial';
    } else {
      overlay.earthText.textContent = 'Tierra · Basalto';
    }
  } else {
    overlay.earthText.textContent = 'Tierra';
  }
  ctx.earthMesh.getWorldPosition(worldPosScratch);
  const earthOffset = state.cameraMode === CameraMode.Earth ? state.earthRadius * 2.2 : 3.2;
  positionLabel(overlay.earth, worldPosScratch, ctx.camera, width, height, earthOffset);

  if (state.cameraMode === CameraMode.Earth && state.status !== OrbitStatus.Collided) {
    ctx.moonMesh.getWorldPosition(worldPosScratch);
    positionLabel(overlay.moon, worldPosScratch, ctx.camera, width, height, 1.5);
  } else {
    overlay.moon.style.display = 'none';
  }

  if (
    state.cameraMode === CameraMode.Earth &&
    state.status === OrbitStatus.Collided &&
    state.collision.protoMoonProgress >= 0.2 &&
    effects.protoMoonMesh &&
    effects.protoMoonMesh.visible
  ) {
    effects.protoMoonMesh.getWorldPosition(worldPosScratch);
    positionLabel(overlay.protoMoon, worldPosScratch, ctx.camera, width, height, 1.15);
  } else {
    overlay.protoMoon.style.display = 'none';
  }

  for (const planet of ctx.planets) {
    const el = overlay.planets.get(planet.config.name);
    if (!el) {
      continue;
    }
    if (!showSolarLabels) {
      el.style.display = 'none';
      continue;
    }
    planet.mesh.getWorldPosition(worldPosScratch);
    positionLabel(
      el,
      worldPosScratch,
      ctx.camera,
      width,
      height,
      planet.config.visualRadius + 2.4
    );
  }
}
