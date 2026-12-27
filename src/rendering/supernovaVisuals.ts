import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { SceneContext } from './sceneSetup';
import { createGlowSpriteTexture, createStarDotTexture } from './textures/effectsTextures';

export interface SupernovaVisuals {
  rootGroup: THREE.Group;
  flashSprite: THREE.Sprite;
  shockwaveShell: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  shockwaveRing: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;
  ejectaPoints: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  ejectaDirections: Float32Array;
  ejectaSpeeds: Float32Array;
  pulsarGroup: THREE.Group;
  pulsarHalo: THREE.Sprite;
  remnantInner: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  remnantOuter: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
}

const SHOCK_VERTEX_SHADER = `
varying vec3 vNormalView;
varying vec3 vViewDir;
varying vec3 vLocalPos;
void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormalView = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  vLocalPos = normalize(position);
  gl_Position = projectionMatrix * mvPos;
}
`;

const SHOCK_FRAGMENT_SHADER = `
uniform float uOpacity;
uniform float uTime;
varying vec3 vNormalView;
varying vec3 vViewDir;
varying vec3 vLocalPos;
void main() {
  float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
  float fresnel = pow(clamp(1.0 - ndv, 0.0, 1.0), 2.4);
  float filament = 0.72 + 0.28 * sin(vLocalPos.x * 16.0 + uTime * 2.5) * cos(vLocalPos.y * 14.0 - uTime * 1.9);
  vec3 coreCol = vec3(0.76, 0.94, 1.0);
  vec3 rimCol = vec3(1.0, 0.56, 0.22);
  vec3 col = mix(rimCol, coreCol, smoothstep(0.25, 0.92, fresnel));
  float alpha = (0.08 + 0.92 * fresnel) * filament * uOpacity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
}
`;

const JET_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const JET_FRAGMENT_SHADER = `
uniform float uOpacity;
varying vec2 vUv;
void main() {
  float tipFade = smoothstep(0.0, 0.72, vUv.y);
  float baseFade = smoothstep(1.0, 0.88, vUv.y);
  float alpha = tipFade * baseFade * uOpacity;
  vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.88, 0.95, 1.0), vUv.y);
  gl_FragColor = vec4(col, alpha);
}
`;

export function createSupernovaVisuals(ctx: SceneContext): SupernovaVisuals {
  const rootGroup = new THREE.Group();
  rootGroup.visible = false;
  ctx.scene.add(rootGroup);

  let flashTexture = createGlowSpriteTexture(
    'rgba(255, 255, 255, 1)',
    'rgba(186, 230, 253, 0.52)'
  );
  const flashSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: flashTexture,
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  rootGroup.add(flashSprite);

  const shockwaveShell = new THREE.Mesh(
    new THREE.SphereGeometry(1, 36, 28),
    new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0 },
        uTime: { value: 0 }
      },
      vertexShader: SHOCK_VERTEX_SHADER,
      fragmentShader: SHOCK_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  rootGroup.add(shockwaveShell);

  const shockwaveRing = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.0, 72),
    new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  shockwaveRing.rotation.x = Math.PI / 2;
  rootGroup.add(shockwaveRing);

  const particleCount = 360;
  const rand = createSeededRandom(4409);
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const ejectaDirections = new Float32Array(particleCount * 3);
  const ejectaSpeeds = new Float32Array(particleCount);
  const palette = [
    new THREE.Color(0xe0f2fe),
    new THREE.Color(0x38bdf8),
    new THREE.Color(0xfdba74),
    new THREE.Color(0xf97316)
  ];

  for (let i = 0; i < particleCount; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const flatten = 0.45 + 0.55 * Math.abs(Math.sin(phi));
    const dx = Math.sin(phi) * Math.cos(theta);
    const dy = Math.cos(phi) * flatten * 0.65;
    const dz = Math.sin(phi) * Math.sin(theta);
    ejectaDirections[i * 3] = dx;
    ejectaDirections[i * 3 + 1] = dy;
    ejectaDirections[i * 3 + 2] = dz;
    ejectaSpeeds[i] = 0.55 + rand() * 0.65;
    const col = palette[i % palette.length];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  let particleTexture = createStarDotTexture();
  const ejectaGeo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  ejectaGeo.setAttribute('position', posAttr);
  ejectaGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const ejectaPoints = new THREE.Points(
    ejectaGeo,
    new THREE.PointsMaterial({
      size: 6.2,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    })
  );
  ejectaPoints.frustumCulled = false;
  rootGroup.add(ejectaPoints);

  const pulsarGroup = new THREE.Group();
  pulsarGroup.rotation.z = 0.48;
  pulsarGroup.visible = false;

  const pulsarCore = new THREE.Mesh(
    new THREE.SphereGeometry(1.15, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
  );
  pulsarGroup.add(pulsarCore);

  const pulsarHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: flashTexture,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  pulsarHalo.scale.set(9.5, 9.5, 1);
  pulsarGroup.add(pulsarHalo);

  const jetMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uOpacity: { value: 0.42 }
    },
    vertexShader: JET_VERTEX_SHADER,
    fragmentShader: JET_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const jetNorth = new THREE.Mesh(new THREE.ConeGeometry(1.4, 38, 18, 1, true), jetMaterial);
  jetNorth.position.y = 19;
  jetNorth.rotation.x = Math.PI;
  pulsarGroup.add(jetNorth);

  const jetSouth = new THREE.Mesh(new THREE.ConeGeometry(1.4, 38, 18, 1, true), jetMaterial);
  jetSouth.position.y = -19;
  pulsarGroup.add(jetSouth);

  rootGroup.add(pulsarGroup);

  const remnantInner = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  rootGroup.add(remnantInner);

  const remnantOuter = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  );
  rootGroup.add(remnantOuter);

  ctx.renderer.domElement.addEventListener('webglcontextrestored', () => {
    const oldFlash = flashTexture;
    const oldParticle = particleTexture;
    flashTexture = createGlowSpriteTexture(
      'rgba(255, 255, 255, 1)',
      'rgba(186, 230, 253, 0.52)'
    );
    particleTexture = createStarDotTexture();
    flashSprite.material.map = flashTexture;
    flashSprite.material.needsUpdate = true;
    pulsarHalo.material.map = flashTexture;
    pulsarHalo.material.needsUpdate = true;
    ejectaPoints.material.map = particleTexture;
    ejectaPoints.material.needsUpdate = true;
    oldFlash.dispose();
    oldParticle.dispose();
  });

  return {
    rootGroup,
    flashSprite,
    shockwaveShell,
    shockwaveRing,
    ejectaPoints,
    ejectaDirections,
    ejectaSpeeds,
    pulsarGroup,
    pulsarHalo,
    remnantInner,
    remnantOuter
  };
}

export function clearSupernovaVisuals(visuals: SupernovaVisuals): void {
  visuals.rootGroup.visible = false;
  visuals.flashSprite.material.opacity = 0;
  visuals.shockwaveShell.visible = false;
  visuals.shockwaveRing.visible = false;
  visuals.ejectaPoints.visible = false;
  visuals.pulsarGroup.visible = false;
  visuals.remnantInner.visible = false;
  visuals.remnantOuter.visible = false;
}

export function updateSupernovaVisuals(
  visuals: SupernovaVisuals,
  state: SimulationState,
  dtSec: number
): void {
  const sn = state.supernova;
  if (!sn.active) {
    if (visuals.rootGroup.visible) {
      clearSupernovaVisuals(visuals);
    }
    return;
  }

  visuals.rootGroup.visible = true;

  if (!sn.detonated) {
    const pulse = 0.7 + 0.3 * Math.sin(sn.elapsedSec * 28);
    visuals.flashSprite.visible = true;
    visuals.flashSprite.scale.setScalar(26 + pulse * 14);
    visuals.flashSprite.material.opacity = 0.35 + (sn.elapsedSec / 1.2) * 0.45;
    visuals.shockwaveShell.visible = false;
    visuals.shockwaveRing.visible = false;
    visuals.ejectaPoints.visible = false;
    visuals.pulsarGroup.visible = false;
    visuals.remnantInner.visible = false;
    visuals.remnantOuter.visible = false;
    return;
  }

  const shockUnits = Math.max(1.0, sn.shockwaveRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
  const shockFade = Math.max(0, 1 - Math.max(0, sn.shockwaveRadiusAU - 7.5) / 5.0);

  visuals.flashSprite.visible = sn.flashIntensity > 0.01;
  if (visuals.flashSprite.visible) {
    const fScale = Math.min(195, 42 + (1 - sn.flashIntensity) * 140);
    visuals.flashSprite.scale.setScalar(fScale);
    visuals.flashSprite.material.opacity = Math.min(0.95, sn.flashIntensity * 1.15);
  }

  visuals.shockwaveShell.visible = shockFade > 0.01;
  if (visuals.shockwaveShell.visible) {
    visuals.shockwaveShell.scale.setScalar(shockUnits);
    visuals.shockwaveShell.material.uniforms.uOpacity.value = 0.85 * shockFade;
    visuals.shockwaveShell.material.uniforms.uTime.value = sn.elapsedSec;
  }

  visuals.shockwaveRing.visible = shockFade > 0.01;
  if (visuals.shockwaveRing.visible) {
    visuals.shockwaveRing.scale.setScalar(shockUnits);
    visuals.shockwaveRing.material.opacity = 0.62 * shockFade;
  }

  visuals.ejectaPoints.visible = true;
  const posAttr = visuals.ejectaPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
  const arr = posAttr.array as Float32Array;
  const baseR = Math.min(shockUnits, 680);
  for (let i = 0; i < visuals.ejectaSpeeds.length; i++) {
    const r = baseR * visuals.ejectaSpeeds[i];
    arr[i * 3] = visuals.ejectaDirections[i * 3] * r;
    arr[i * 3 + 1] = visuals.ejectaDirections[i * 3 + 1] * r;
    arr[i * 3 + 2] = visuals.ejectaDirections[i * 3 + 2] * r;
  }
  posAttr.needsUpdate = true;
  visuals.ejectaPoints.material.opacity = Math.max(0.18, 0.9 * shockFade);

  const showPulsar = sn.elapsedSec >= 3.2;
  visuals.pulsarGroup.visible = showPulsar;
  if (showPulsar) {
    const pulsarFade = Math.min(1, (sn.elapsedSec - 3.2) / 2.2);
    visuals.pulsarGroup.scale.setScalar(0.6 + 0.4 * pulsarFade);
    visuals.pulsarHalo.material.opacity = 0.88 * pulsarFade;
    visuals.pulsarGroup.rotation.y += dtSec * 5.2;
  }

  const showRemnant = sn.remnantIntensity > 0.01;
  visuals.remnantInner.visible = showRemnant;
  visuals.remnantOuter.visible = showRemnant;
  if (showRemnant) {
    const remInnerR = 16 + Math.min(180, shockUnits * 0.24);
    const remOuterR = 26 + Math.min(280, shockUnits * 0.36);
    visuals.remnantInner.scale.set(remInnerR, remInnerR * 0.82, remInnerR);
    visuals.remnantOuter.scale.set(remOuterR, remOuterR * 0.9, remOuterR);
    visuals.remnantInner.material.opacity = 0.14 * sn.remnantIntensity;
    visuals.remnantOuter.material.opacity = 0.1 * sn.remnantIntensity;
    visuals.remnantInner.rotation.y += dtSec * 0.14;
    visuals.remnantOuter.rotation.y -= dtSec * 0.09;
  }
}
