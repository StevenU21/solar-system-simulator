import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { ICE_COMET_IMPACT_SEC } from '../physics/climateEngine';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { SceneContext } from './sceneSetup';
import { createGlowSpriteTexture, createStarDotTexture } from './textures/effectsTextures';
import { disposeObjectTree, VisualLayer } from './visualLayer';

const IMPACT_RAND = createSeededRandom(5101);
const EJECTA_RAND = createSeededRandom(5109);
const EJECTA_COUNT = 56;
const Y_UP = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const TAIL_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const TAIL_FRAGMENT_SHADER = `
uniform float uOpacity;
uniform float uTime;
varying vec2 vUv;
void main() {
  float rootFade = smoothstep(0.0, 0.08, vUv.y);
  float tipFade = pow(1.0 - vUv.y, 1.35);
  float sideFade = sin(vUv.x * 3.14159265);
  float ripple = 0.84 + 0.16 * sin(vUv.y * 26.0 - uTime * 9.5 + vUv.x * 6.28318);
  float alpha = rootFade * tipFade * (0.4 + 0.6 * sideFade) * ripple * uOpacity;
  vec3 col = mix(vec3(0.88, 0.97, 1.0), vec3(0.22, 0.74, 0.97), vUv.y);
  gl_FragColor = vec4(col * 1.38, alpha);
}
`;

interface EjectaTemplate {
  tx: number;
  ty: number;
  outSpeed: number;
  tanSpeed: number;
}

export interface IceCometVisualLayer extends VisualLayer {
  triggerImpact: () => void;
}

function buildBasis(
  normal: THREE.Vector3,
  tangentA: THREE.Vector3,
  tangentB: THREE.Vector3
): void {
  const ref = Math.abs(normal.y) < 0.9 ? Y_UP : Z_AXIS;
  tangentA.crossVectors(ref, normal).normalize();
  tangentB.crossVectors(normal, tangentA).normalize();
}

export function createIceCometVisuals(
  ctx: SceneContext,
  signal: AbortSignal
): IceCometVisualLayer {
  const group = new THREE.Group();
  group.visible = false;
  ctx.earthSystemGroup.add(group);

  const r = VISUAL_SCALES.EARTH_VISUAL_RADIUS;
  const nucleusMesh = new THREE.Mesh(
    new THREE.DodecahedronGeometry(r * 0.14, 0),
    new THREE.MeshStandardMaterial({
      color: 0xf0f9ff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.72,
      roughness: 0.42,
      metalness: 0.08
    })
  );
  group.add(nucleusMesh);

  let comaTexture = createGlowSpriteTexture(
    'rgba(240, 249, 255, 0.98)',
    'rgba(56, 189, 248, 0.36)'
  );
  const comaSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: comaTexture,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(comaSprite);

  const tailGeo = new THREE.CylinderGeometry(r * 0.24, r * 0.05, 1.0, 16, 1, true);
  tailGeo.translate(0, 0.5, 0);
  const tailMesh = new THREE.Mesh(
    tailGeo,
    new THREE.ShaderMaterial({
      vertexShader: TAIL_VERTEX_SHADER,
      fragmentShader: TAIL_FRAGMENT_SHADER,
      uniforms: {
        uOpacity: { value: 0 },
        uTime: { value: 0 }
      },
      transparent: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(tailMesh);

  const flashLight = new THREE.PointLight(0xbae6fd, 0, 28, 0);
  group.add(flashLight);

  const flashSphere = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.36, 20, 16),
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(flashSphere);

  const splashRingInner = new THREE.Mesh(
    new THREE.RingGeometry(r * 0.14, r * 0.28, 40),
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(splashRingInner);

  const splashRingOuter = new THREE.Mesh(
    new THREE.RingGeometry(r * 0.26, r * 0.42, 44),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(splashRingOuter);

  const positions = new Float32Array(EJECTA_COUNT * 3);
  const colors = new Float32Array(EJECTA_COUNT * 3);
  const ejectaTemplates: EjectaTemplate[] = [];
  for (let i = 0; i < EJECTA_COUNT; i++) {
    const angle = EJECTA_RAND() * Math.PI * 2;
    const spread = 0.55 + EJECTA_RAND() * 0.85;
    ejectaTemplates.push({
      tx: Math.cos(angle) * spread,
      ty: Math.sin(angle) * spread,
      outSpeed: 1.45 + EJECTA_RAND() * 2.25,
      tanSpeed: 0.95 + EJECTA_RAND() * 2.4
    });
    const mix = EJECTA_RAND();
    colors[i * 3] = 0.72 + mix * 0.26;
    colors[i * 3 + 1] = 0.91 + mix * 0.08;
    colors[i * 3 + 2] = 1.0;
  }

  const ejectaGeo = new THREE.BufferGeometry();
  ejectaGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  ejectaGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  let dotTexture = createStarDotTexture();
  const ejectaParticles = new THREE.Points(
    ejectaGeo,
    new THREE.PointsMaterial({
      size: 0.34,
      map: dotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    })
  );
  group.add(ejectaParticles);

  const normalVec = new THREE.Vector3(0.45, 0.32, 0.83).normalize();
  const tangentA = new THREE.Vector3(1, 0, 0);
  const tangentB = new THREE.Vector3(0, 1, 0);
  const camWorldScratch = new THREE.Vector3();
  const earthWorldScratch = new THREE.Vector3();
  const toCamScratch = new THREE.Vector3();
  let clickIndex = 0;

  buildBasis(normalVec, tangentA, tangentB);

  ctx.renderer.domElement.addEventListener(
    'webglcontextrestored',
    () => {
      comaTexture.dispose();
      dotTexture.dispose();
      comaTexture = createGlowSpriteTexture(
        'rgba(240, 249, 255, 0.98)',
        'rgba(56, 189, 248, 0.36)'
      );
      dotTexture = createStarDotTexture();
      comaSprite.material.map = comaTexture;
      comaSprite.material.needsUpdate = true;
      ejectaParticles.material.map = dotTexture;
      ejectaParticles.material.needsUpdate = true;
    },
    { signal }
  );

  const triggerImpact = (): void => {
    ctx.camera.getWorldPosition(camWorldScratch);
    ctx.earthMesh.getWorldPosition(earthWorldScratch);
    toCamScratch.subVectors(camWorldScratch, earthWorldScratch);
    if (toCamScratch.lengthSq() < 1e-4) {
      toCamScratch.set(0.3, 0.3, 0.9).normalize();
    } else {
      toCamScratch.normalize();
    }

    const side = clickIndex % 2 === 0 ? 1 : -1;
    clickIndex += 1;
    const azOffset = side * (0.42 + IMPACT_RAND() * 0.44);
    const elOffset = 0.22 + (IMPACT_RAND() - 0.35) * 0.42;

    buildBasis(toCamScratch, tangentA, tangentB);
    normalVec
      .copy(toCamScratch)
      .multiplyScalar(Math.cos(azOffset))
      .addScaledVector(tangentA, Math.sin(azOffset))
      .addScaledVector(tangentB, elOffset)
      .normalize();
    buildBasis(normalVec, tangentA, tangentB);

    group.visible = true;
  };

  const clear = (): void => {
    group.visible = false;
    nucleusMesh.visible = false;
    comaSprite.visible = false;
    comaSprite.material.opacity = 0;
    tailMesh.visible = false;
    tailMesh.material.uniforms.uOpacity.value = 0;
    flashLight.intensity = 0;
    flashSphere.visible = false;
    flashSphere.material.opacity = 0;
    splashRingInner.visible = false;
    splashRingInner.material.opacity = 0;
    splashRingOuter.visible = false;
    splashRingOuter.material.opacity = 0;
    ejectaParticles.visible = false;
    ejectaParticles.material.opacity = 0;
  };

  const update = (state: SimulationState): void => {
    if (!state.iceComet.active || state.solar.engulfed) {
      if (group.visible) {
        clear();
      }
      return;
    }

    const t = state.iceComet.elapsedSec;
    const earthR = VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius;
    const nx = normalVec.x;
    const ny = normalVec.y;
    const nz = normalVec.z;

    group.visible = true;
    group.position.copy(ctx.earthMesh.position);

    if (t < ICE_COMET_IMPACT_SEC) {
      const p = Math.max(0, Math.min(1, t / ICE_COMET_IMPACT_SEC));
      const eased = p * (0.48 + 0.52 * p);
      const dist = earthR * (5.2 - eased * 4.19);
      const px = nx * dist;
      const py = ny * dist;
      const pz = nz * dist;

      nucleusMesh.visible = true;
      nucleusMesh.position.set(px, py, pz);
      nucleusMesh.scale.setScalar(state.earthRadius);
      nucleusMesh.rotation.set(t * 2.8, t * 3.6, t * 1.9);

      const comaFade = Math.min(1, p * 2.8);
      const comaSize = earthR * (0.85 + p * 0.55);
      comaSprite.visible = true;
      comaSprite.position.set(px, py, pz);
      comaSprite.scale.set(comaSize, comaSize, 1);
      comaSprite.material.opacity = comaFade * 0.92;

      const tailLen = earthR * (1.8 + p * 1.9);
      tailMesh.visible = true;
      tailMesh.position.set(px, py, pz);
      tailMesh.quaternion.setFromUnitVectors(Y_UP, normalVec);
      tailMesh.scale.set(state.earthRadius, tailLen, state.earthRadius);
      tailMesh.material.uniforms.uOpacity.value = Math.min(1, p * 2.4) * 0.92;
      tailMesh.material.uniforms.uTime.value = t;
    } else {
      nucleusMesh.visible = false;
      comaSprite.visible = false;
      tailMesh.visible = false;
    }

    if (t >= ICE_COMET_IMPACT_SEC) {
      const bt = t - ICE_COMET_IMPACT_SEC;
      const surfaceDist = earthR * 1.015;
      const sx = nx * surfaceDist;
      const sy = ny * surfaceDist;
      const sz = nz * surfaceDist;

      const lightFade = Math.exp(-bt * 4.4);
      flashLight.position.set(nx * (earthR * 1.45), ny * (earthR * 1.45), nz * (earthR * 1.45));
      flashLight.intensity = lightFade * 11.5;

      const flashFade = Math.exp(-bt * 3.5);
      flashSphere.visible = flashFade > 0.015;
      flashSphere.position.set(sx, sy, sz);
      flashSphere.scale.setScalar(state.earthRadius * (0.45 + bt * 2.55));
      flashSphere.material.opacity = flashFade * 0.88;

      const innerFade = Math.exp(-bt * 2.35);
      splashRingInner.visible = innerFade > 0.015;
      splashRingInner.position.set(sx * 1.03, sy * 1.03, sz * 1.03);
      splashRingInner.quaternion.setFromUnitVectors(Z_AXIS, normalVec);
      splashRingInner.scale.setScalar(state.earthRadius * (0.52 + bt * 3.25));
      splashRingInner.material.opacity = innerFade * 0.94;

      const outerFade = Math.exp(-bt * 1.75);
      splashRingOuter.visible = outerFade > 0.015;
      splashRingOuter.position.set(sx * 1.045, sy * 1.045, sz * 1.045);
      splashRingOuter.quaternion.setFromUnitVectors(Z_AXIS, normalVec);
      splashRingOuter.scale.setScalar(state.earthRadius * (0.68 + bt * 4.65));
      splashRingOuter.material.opacity = outerFade * 0.72;

      const ejectaFade = Math.exp(-bt * 1.42);
      ejectaParticles.visible = ejectaFade > 0.02;
      if (ejectaParticles.visible) {
        const attr = ejectaParticles.geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        const gravity = 1.65;
        for (let i = 0; i < EJECTA_COUNT; i++) {
          const tpl = ejectaTemplates[i];
          const radialOut = Math.max(0, tpl.outSpeed * bt - 0.5 * gravity * bt * bt);
          const tangentDist = tpl.tanSpeed * bt;
          arr[i * 3] =
            sx +
            nx * (radialOut * state.earthRadius) +
            (tangentA.x * tpl.tx + tangentB.x * tpl.ty) *
              tangentDist *
              state.earthRadius;
          arr[i * 3 + 1] =
            sy +
            ny * (radialOut * state.earthRadius) +
            (tangentA.y * tpl.tx + tangentB.y * tpl.ty) *
              tangentDist *
              state.earthRadius;
          arr[i * 3 + 2] =
            sz +
            nz * (radialOut * state.earthRadius) +
            (tangentA.z * tpl.tx + tangentB.z * tpl.ty) *
              tangentDist *
              state.earthRadius;
        }
        attr.needsUpdate = true;
        ejectaParticles.material.size = 0.28 + state.earthRadius * 0.14;
        ejectaParticles.material.opacity = ejectaFade * 0.96;
      }
    } else {
      flashLight.intensity = 0;
      flashSphere.visible = false;
      splashRingInner.visible = false;
      splashRingOuter.visible = false;
      ejectaParticles.visible = false;
    }
  };

  return {
    triggerImpact,
    update: (state, _dtSec) => update(state),
    clear,
    dispose: () => {
      clear();
      comaTexture.dispose();
      dotTexture.dispose();
      disposeObjectTree(group);
    }
  };
}
