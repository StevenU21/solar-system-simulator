import * as THREE from 'three';
import {
  ALPHA_CEN_A_BODY_NAME,
  ALPHA_CEN_B_BODY_NAME,
  isDistantStarName,
  PROXIMA_BODY_NAME,
  SUN_BODY_NAME
} from '../config/catalogs';
import { VISUAL_SCALES } from '../config/constants';
import { CameraMode, SolarPhase } from '../config/enums';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { SceneContext } from './sceneSetup';

const shakeRandom = createSeededRandom(202607);
const cameraFocusScratch = new THREE.Vector3();
const cameraPosScratch = new THREE.Vector3();

export function updateCameraTransform(
  ctx: SceneContext,
  state: SimulationState,
  dtSec = 0
): void {
  const zoomAlpha = dtSec > 0 ? 1 - Math.exp(-7.7 * dtSec) : 0;
  state.cam.distance += (state.cam.targetDistance - state.cam.distance) * zoomAlpha;
  const focus = cameraFocusScratch.set(0, 0, 0);
  if (state.selectedPlanetName === PROXIMA_BODY_NAME) {
    focus.copy(ctx.deepSpace.proximaWorldPos);
  } else if (state.selectedPlanetName === ALPHA_CEN_A_BODY_NAME) {
    ctx.deepSpace.alphaCenAMesh.getWorldPosition(focus);
    const minSafeDist = 5.2 * state.alphaCentauri.visualScale * 2.15;
    if (state.cam.targetDistance < minSafeDist) {
      state.cam.targetDistance = minSafeDist;
    }
  } else if (state.selectedPlanetName === ALPHA_CEN_B_BODY_NAME) {
    ctx.deepSpace.alphaCenBMesh.getWorldPosition(focus);
  } else if (state.selectedPlanetName === SUN_BODY_NAME) {
    if (
      state.sun.phase !== SolarPhase.BlackHole &&
      state.sun.phase !== SolarPhase.NeutronStar
    ) {
      const sunUnits = Math.max(1.25, state.sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
      const minSafeDist = sunUnits * 1.85;
      if (state.cam.targetDistance < minSafeDist) {
        state.cam.targetDistance = minSafeDist;
      }
    }
  } else if (state.selectedPlanetName) {
    const idx = ctx.planets.findIndex((item) => item.config.name === state.selectedPlanetName);
    if (idx >= 0 && !state.solarPlanets[idx].engulfed) {
      focus.copy(ctx.planets[idx].mesh.position);
    }
  } else if (state.cameraMode === CameraMode.Earth && !state.solar.engulfed) {
    focus.copy(ctx.earthSystemGroup.position);
  }

  const effectiveYaw =
    !state.selectedPlanetName &&
    state.cameraMode === CameraMode.Earth &&
    state.cam.lockToSun &&
    !state.solar.engulfed
      ? state.earthHelioAngle + Math.PI / 2 + state.cam.yaw
      : state.cam.yaw;

  const cosPitch = Math.cos(state.cam.pitch);
  const sinPitch = Math.sin(state.cam.pitch);
  const cosYaw = Math.cos(effectiveYaw);
  const sinYaw = Math.sin(effectiveYaw);

  const camPos = cameraPosScratch.set(
    focus.x + state.cam.distance * cosPitch * sinYaw,
    focus.y + state.cam.distance * sinPitch,
    focus.z + state.cam.distance * cosPitch * cosYaw
  );

  if (state.collision.shake > 0.01) {
    const shakeAmount = state.collision.shake * 0.9;
    camPos.x += (shakeRandom() - 0.5) * shakeAmount;
    camPos.y += (shakeRandom() - 0.5) * shakeAmount;
    camPos.z += (shakeRandom() - 0.5) * shakeAmount;
  }

  ctx.camera.position.copy(camPos);
  ctx.camera.lookAt(focus);

  if (state.collision.shake > 0) {
    state.collision.shake = Math.max(0, state.collision.shake - dtSec * 1.1);
  }
}

export function bindCameraInputs(
  ctx: SceneContext,
  state: SimulationState,
  onSelectBody?: (planetName: string | null) => void,
  onEmptyTap?: () => void
): () => void {
  const controller = new AbortController();
  const { signal } = controller;
  const domElement = ctx.renderer.domElement;
  const { camera, renderer } = ctx;
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const projScratch = new THREE.Vector3();
  const worldScratch = new THREE.Vector3();
  let downX = 0;
  let downY = 0;
  let pointerDownOnCanvas = false;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchCandidateTap = false;

  const pickBodyAt = (clientX: number, clientY: number, hitRadiusPx = 24): boolean => {
    if (!onSelectBody) {
      return false;
    }
    const rect = domElement.getBoundingClientRect();
    pointerNDC.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

    const raycastCandidates: Array<{ object: THREE.Object3D; planetName: string | null }> = [];
    const screenCandidates: Array<{ object: THREE.Object3D; planetName: string | null }> = [];
    if (ctx.sunMesh.visible) {
      raycastCandidates.push({ object: ctx.sunMesh, planetName: SUN_BODY_NAME });
    } else if (ctx.blackHoleGroup.visible) {
      raycastCandidates.push({ object: ctx.blackHoleDisk, planetName: SUN_BODY_NAME });
      if (ctx.blackHoleGroup.children[0]) {
        raycastCandidates.push({
          object: ctx.blackHoleGroup.children[0],
          planetName: SUN_BODY_NAME
        });
      }
    }
    const isDistantStar = isDistantStarName(state.selectedPlanetName);
    raycastCandidates.push({
      object: ctx.deepSpace.proximaMesh,
      planetName: PROXIMA_BODY_NAME
    });
    raycastCandidates.push({
      object: ctx.deepSpace.alphaCenAMesh,
      planetName: ALPHA_CEN_A_BODY_NAME
    });
    raycastCandidates.push({
      object: ctx.deepSpace.alphaCenBMesh,
      planetName: ALPHA_CEN_B_BODY_NAME
    });
    screenCandidates.push({ object: ctx.sunMesh, planetName: SUN_BODY_NAME });
    if (
      isDistantStar ||
      (state.cameraMode === CameraMode.Solar && state.cam.distance >= 700)
    ) {
      screenCandidates.push({
        object: ctx.deepSpace.proximaMesh,
        planetName: PROXIMA_BODY_NAME
      });
      screenCandidates.push({
        object: ctx.deepSpace.alphaCenAMesh,
        planetName: ALPHA_CEN_A_BODY_NAME
      });
      screenCandidates.push({
        object: ctx.deepSpace.alphaCenBMesh,
        planetName: ALPHA_CEN_B_BODY_NAME
      });
    }
    if (!state.solar.engulfed) {
      raycastCandidates.push({ object: ctx.earthMesh, planetName: null });
      if (!isDistantStar) {
        screenCandidates.push({ object: ctx.earthMesh, planetName: null });
      }
    }
    for (let i = 0; i < ctx.planets.length; i++) {
      if (!state.solarPlanets[i].engulfed) {
        const entry = {
          object: ctx.planets[i].mesh,
          planetName: ctx.planets[i].config.name
        };
        raycastCandidates.push(entry);
        if (!isDistantStar) {
          screenCandidates.push(entry);
        }
      }
    }

    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(
      raycastCandidates.map((item) => item.object),
      false
    );
    if (hits.length > 0) {
      const hitObj = hits[0].object;
      const match = raycastCandidates.find((item) => item.object === hitObj);
      if (match) {
        onSelectBody(match.planetName);
        return true;
      }
    }

    let bestDist = hitRadiusPx;
    let bestMatch: { planetName: string | null } | null = null;
    for (const candidate of screenCandidates) {
      candidate.object.getWorldPosition(worldScratch);
      projScratch.copy(worldScratch).project(camera);
      if (projScratch.z < -1 || projScratch.z > 1) {
        continue;
      }
      const sx = rect.left + (projScratch.x * 0.5 + 0.5) * rect.width;
      const sy = rect.top + (-projScratch.y * 0.5 + 0.5) * rect.height;
      const d = Math.hypot(clientX - sx, clientY - sy);
      if (d < bestDist) {
        bestDist = d;
        bestMatch = candidate;
      }
    }
    if (bestMatch) {
      onSelectBody(bestMatch.planetName);
      return true;
    }
    return false;
  };

  domElement.addEventListener(
    'mousedown',
    (event) => {
      state.cam.isDragging = true;
      state.cam.lastX = event.clientX;
      state.cam.lastY = event.clientY;
      downX = event.clientX;
      downY = event.clientY;
      pointerDownOnCanvas = true;
    },
    { signal }
  );

  window.addEventListener(
    'mouseup',
    (event) => {
      const wasCanvasClick =
        pointerDownOnCanvas &&
        Math.hypot(event.clientX - downX, event.clientY - downY) < 6;
      state.cam.isDragging = false;
      pointerDownOnCanvas = false;
      if (wasCanvasClick) {
        if (!pickBodyAt(event.clientX, event.clientY)) {
          onEmptyTap?.();
        }
      }
    },
    { signal }
  );

  window.addEventListener(
    'mousemove',
    (event) => {
      if (!state.cam.isDragging) {
        return;
      }
      const dx = event.clientX - state.cam.lastX;
      const dy = event.clientY - state.cam.lastY;
      state.cam.lastX = event.clientX;
      state.cam.lastY = event.clientY;
      state.cam.yaw -= dx * 0.0065;
      state.cam.pitch = Math.max(-1.42, Math.min(1.42, state.cam.pitch + dy * 0.0065));
    },
    { signal }
  );

  domElement.addEventListener(
    'wheel',
    (event) => {
      event.preventDefault();
      const zoomFactor = event.deltaY > 0 ? 1.1 : 0.91;
      state.cam.targetDistance = Math.max(8, Math.min(2800, state.cam.targetDistance * zoomFactor));
    },
    { passive: false, signal }
  );

  domElement.addEventListener(
    'touchstart',
    (event) => {
      if (event.touches.length === 1) {
        state.cam.isDragging = true;
        state.cam.lastX = event.touches[0].clientX;
        state.cam.lastY = event.touches[0].clientY;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        touchCandidateTap = true;
      } else if (event.touches.length === 2) {
        state.cam.isDragging = false;
        touchCandidateTap = false;
        state.cam.pinchDistance = Math.hypot(
          event.touches[0].clientX - event.touches[1].clientX,
          event.touches[0].clientY - event.touches[1].clientY
        );
      }
    },
    { passive: true, signal }
  );

  domElement.addEventListener(
    'touchmove',
    (event) => {
      if (event.touches.length === 1 && state.cam.isDragging) {
        if (
          touchCandidateTap &&
          Math.hypot(
            event.touches[0].clientX - touchStartX,
            event.touches[0].clientY - touchStartY
          ) >= 10
        ) {
          touchCandidateTap = false;
        }
        const dx = event.touches[0].clientX - state.cam.lastX;
        const dy = event.touches[0].clientY - state.cam.lastY;
        state.cam.lastX = event.touches[0].clientX;
        state.cam.lastY = event.touches[0].clientY;
        state.cam.yaw -= dx * 0.007;
        state.cam.pitch = Math.max(-1.42, Math.min(1.42, state.cam.pitch + dy * 0.007));
      } else if (event.touches.length === 2) {
        touchCandidateTap = false;
        const distance = Math.hypot(
          event.touches[0].clientX - event.touches[1].clientX,
          event.touches[0].clientY - event.touches[1].clientY
        );
        if (state.cam.pinchDistance > 0) {
          const scale = state.cam.pinchDistance / distance;
          state.cam.targetDistance = Math.max(8, Math.min(2800, state.cam.targetDistance * scale));
        }
        state.cam.pinchDistance = distance;
      }
    },
    { passive: true, signal }
  );

  domElement.addEventListener(
    'touchend',
    (event) => {
      if (touchCandidateTap && event.touches.length === 0) {
        const touch = event.changedTouches[0];
        if (touch && !pickBodyAt(touch.clientX, touch.clientY, 34)) {
          onEmptyTap?.();
        }
      }
      touchCandidateTap = false;
      state.cam.isDragging = false;
      state.cam.pinchDistance = 0;
    },
    { signal }
  );

  window.addEventListener(
    'resize',
    () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    },
    { signal }
  );

  return () => {
    controller.abort();
  };
}
