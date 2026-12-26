import * as THREE from 'three';
import { CameraMode } from '../config/enums';
import { SimulationState } from '../types/simulation';
import { SceneContext } from './sceneSetup';

export function updateCameraTransform(
  ctx: SceneContext,
  state: SimulationState,
  dtSec = 0
): void {
  state.cam.distance += (state.cam.targetDistance - state.cam.distance) * 0.12;
  const focus = new THREE.Vector3(0, 0, 0);
  if (state.cameraMode === CameraMode.Earth && !state.solar.engulfed) {
    focus.copy(ctx.earthSystemGroup.position);
  }

  const effectiveYaw =
    state.cameraMode === CameraMode.Earth && state.cam.lockToSun && !state.solar.engulfed
      ? state.earthHelioAngle + Math.PI / 2 + state.cam.yaw
      : state.cam.yaw;

  const cosPitch = Math.cos(state.cam.pitch);
  const sinPitch = Math.sin(state.cam.pitch);
  const cosYaw = Math.cos(effectiveYaw);
  const sinYaw = Math.sin(effectiveYaw);

  const camPos = new THREE.Vector3(
    focus.x + state.cam.distance * cosPitch * sinYaw,
    focus.y + state.cam.distance * sinPitch,
    focus.z + state.cam.distance * cosPitch * cosYaw
  );

  if (state.collision.shake > 0.01) {
    const shakeAmount = state.collision.shake * 0.9;
    camPos.x += (Math.random() - 0.5) * shakeAmount;
    camPos.y += (Math.random() - 0.5) * shakeAmount;
    camPos.z += (Math.random() - 0.5) * shakeAmount;
  }

  ctx.camera.position.copy(camPos);
  ctx.camera.lookAt(focus);

  if (state.collision.shake > 0) {
    state.collision.shake = Math.max(0, state.collision.shake - dtSec * 1.1);
  }
}

export function bindCameraInputs(
  domElement: HTMLCanvasElement,
  camera: THREE.PerspectiveCamera,
  renderer: THREE.WebGLRenderer,
  state: SimulationState
): void {
  domElement.addEventListener('mousedown', (event) => {
    state.cam.isDragging = true;
    state.cam.lastX = event.clientX;
    state.cam.lastY = event.clientY;
  });

  window.addEventListener('mouseup', () => {
    state.cam.isDragging = false;
  });

  window.addEventListener('mousemove', (event) => {
    if (!state.cam.isDragging) {
      return;
    }
    const dx = event.clientX - state.cam.lastX;
    const dy = event.clientY - state.cam.lastY;
    state.cam.lastX = event.clientX;
    state.cam.lastY = event.clientY;
    state.cam.yaw -= dx * 0.0065;
    state.cam.pitch = Math.max(-1.42, Math.min(1.42, state.cam.pitch + dy * 0.0065));
  });

  domElement.addEventListener(
    'wheel',
    (event) => {
      event.preventDefault();
      const zoomFactor = event.deltaY > 0 ? 1.1 : 0.91;
      state.cam.targetDistance = Math.max(8, Math.min(2800, state.cam.targetDistance * zoomFactor));
    },
    { passive: false }
  );

  domElement.addEventListener(
    'touchstart',
    (event) => {
      if (event.touches.length === 1) {
        state.cam.isDragging = true;
        state.cam.lastX = event.touches[0].clientX;
        state.cam.lastY = event.touches[0].clientY;
      } else if (event.touches.length === 2) {
        state.cam.isDragging = false;
        state.cam.pinchDistance = Math.hypot(
          event.touches[0].clientX - event.touches[1].clientX,
          event.touches[0].clientY - event.touches[1].clientY
        );
      }
    },
    { passive: true }
  );

  domElement.addEventListener(
    'touchmove',
    (event) => {
      if (event.touches.length === 1 && state.cam.isDragging) {
        const dx = event.touches[0].clientX - state.cam.lastX;
        const dy = event.touches[0].clientY - state.cam.lastY;
        state.cam.lastX = event.touches[0].clientX;
        state.cam.lastY = event.touches[0].clientY;
        state.cam.yaw -= dx * 0.007;
        state.cam.pitch = Math.max(-1.42, Math.min(1.42, state.cam.pitch + dy * 0.007));
      } else if (event.touches.length === 2) {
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
    { passive: true }
  );

  domElement.addEventListener('touchend', () => {
    state.cam.isDragging = false;
    state.cam.pinchDistance = 0;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
