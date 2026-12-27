import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { SceneContext } from './sceneSetup';
import { createGlowSpriteTexture, createStarDotTexture } from './textures/effectsTextures';
import { disposeObjectTree, VisualLayer } from './visualLayer';

const CME_VERTEX_SHADER = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const CME_FRAGMENT_SHADER = `
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  float edgeX = sin(vUv.x * 3.14159265);
  float edgeY = sin(vUv.y * 3.14159265);
  float mask = pow(max(0.0, edgeX * edgeY), 0.72);
  float wave = 0.55 + 0.45 * sin(vUv.x * 16.0 - uTime * 5.2 + sin(vUv.y * 12.0 + uTime * 3.0) * 1.6);
  float streak = 0.5 + 0.5 * sin(vUv.y * 28.0 + uTime * 4.5);
  float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPos))), 1.2);
  vec3 hotCore = vec3(1.0, 0.94, 0.72);
  vec3 plasmaOrange = vec3(0.98, 0.52, 0.14);
  vec3 col = mix(plasmaOrange, hotCore, clamp(wave * 0.65 + rim * 0.45, 0.0, 1.0));
  float alpha = mask * (0.38 + 0.34 * wave + 0.18 * streak + 0.25 * rim) * uOpacity;
  gl_FragColor = vec4(col, alpha);
}
`;

const BOW_SHOCK_VERTEX_SHADER = `
varying vec3 vLocalDir;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  vLocalDir = normalize(position);
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const BOW_SHOCK_FRAGMENT_SHADER = `
uniform float uTime;
uniform float uIntensity;
varying vec3 vLocalDir;
varying vec3 vNormal;
varying vec3 vViewPos;
void main() {
  vec3 viewDir = normalize(vViewPos);
  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 2.0);
  float nose = smoothstep(-0.15, 1.0, vLocalDir.z);
  float hotTip = pow(max(0.0, vLocalDir.z), 5.0);
  float ripple = 0.5 + 0.5 * sin(vLocalDir.z * 14.0 - uTime * 6.5);
  float ring = pow(smoothstep(0.1, 0.95, ripple), 2.0);
  vec3 cyanShield = vec3(0.22, 0.74, 0.97);
  vec3 violetEdge = vec3(0.55, 0.45, 0.98);
  vec3 goldImpact = vec3(1.0, 0.78, 0.36);
  vec3 col = mix(violetEdge, cyanShield, nose);
  col = mix(col, goldImpact, hotTip * (0.48 + 0.28 * ripple));
  float alpha = (fresnel * 0.78 + nose * 0.14 + hotTip * 0.35 + ring * nose * 0.18) * uIntensity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
}
`;

const AURORA_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const AURORA_FRAGMENT_SHADER = `
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
void main() {
  float a = vUv.x * 6.2831853;
  float rays = 0.5 + 0.5 * sin(a * 11.0 + uTime * 2.4 + sin(a * 5.0 - uTime * 1.3) * 1.4);
  float fine = 0.5 + 0.5 * sin(a * 23.0 - uTime * 3.8);
  float shimmer = pow(rays, 1.6) * (0.65 + 0.35 * fine);
  float vertical = sin(vUv.y * 3.14159265);
  vec3 emerald = vec3(0.2, 0.85, 0.58);
  vec3 cyan = vec3(0.18, 0.82, 0.92);
  vec3 violet = vec3(0.68, 0.36, 0.96);
  vec3 col = mix(emerald, cyan, smoothstep(0.15, 0.6, vUv.y));
  col = mix(col, violet, smoothstep(0.5, 0.95, vUv.y));
  float alpha = vertical * (0.35 + 0.85 * shimmer) * uIntensity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
}
`;

const UNSHIELDED_GLOW_VERTEX_SHADER = `
varying vec3 vNormal;
varying vec3 vViewPos;
varying vec3 vLocalPos;
void main() {
  vLocalPos = normalize(position);
  vNormal = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`;

const UNSHIELDED_GLOW_FRAGMENT_SHADER = `
uniform float uTime;
uniform float uIntensity;
varying vec3 vNormal;
varying vec3 vViewPos;
varying vec3 vLocalPos;
void main() {
  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPos))), 1.45);
  float pulse = 0.68 + 0.32 * sin(uTime * 8.5 + vLocalPos.y * 9.0 + vLocalPos.z * 7.0);
  float crack = 0.5 + 0.5 * sin(vLocalPos.x * 16.0 - uTime * 6.0);
  vec3 crimson = vec3(0.95, 0.18, 0.18);
  vec3 magenta = vec3(0.92, 0.25, 0.62);
  vec3 hot = vec3(1.0, 0.68, 0.36);
  vec3 col = mix(crimson, magenta, smoothstep(-0.3, 0.65, crack));
  col = mix(col, hot, pow(max(0.0, vLocalPos.z), 3.0) * 0.55);
  float alpha = (0.28 + fresnel * 0.78) * pulse * uIntensity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
}
`;

const ESCAPE_TAIL_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const ESCAPE_TAIL_FRAGMENT_SHADER = `
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
void main() {
  float along = 1.0 - vUv.y;
  float stream = 0.55 + 0.45 * sin(vUv.y * 16.0 + uTime * 7.5 + sin(vUv.x * 12.5663) * 1.4);
  float streak = 0.5 + 0.5 * sin(vUv.x * 31.4159 - uTime * 2.2);
  float fade = smoothstep(0.0, 0.22, along) * (1.0 - smoothstep(0.55, 1.0, along));
  vec3 orange = vec3(0.98, 0.45, 0.12);
  vec3 crimson = vec3(0.92, 0.16, 0.24);
  vec3 col = mix(orange, crimson, smoothstep(0.15, 0.85, along));
  float alpha = fade * (0.35 + 0.45 * stream + 0.2 * streak) * uIntensity;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
}
`;

function buildDipoleFieldLines(baseRadius: number): THREE.BufferGeometry {
  const vertices: number[] = [];
  const azCount = 10;
  const shells = [2.05, 2.65];
  const segments = 26;

  for (let s = 0; s < shells.length; s++) {
    const lShell = shells[s];
    for (let i = 0; i < azCount; i++) {
      const phi = (i / azCount) * Math.PI * 2;
      const cosPhi = Math.cos(phi);
      const sinPhi = Math.sin(phi);
      const sunFacing = Math.max(0, cosPhi);
      const tailFacing = Math.max(0, -cosPhi);
      const squash = 1.0 - 0.18 * sunFacing + 0.55 * tailFacing;

      for (let k = 0; k < segments; k++) {
        const lat0 = -1.16 + (k / segments) * 2.32;
        const lat1 = -1.16 + ((k + 1) / segments) * 2.32;

        const r0 = baseRadius * lShell * Math.cos(lat0) * Math.cos(lat0);
        const r1 = baseRadius * lShell * Math.cos(lat1) * Math.cos(lat1);

        const rho0 = r0 * Math.cos(lat0) * squash;
        const rho1 = r1 * Math.cos(lat1) * squash;

        vertices.push(
          rho0 * sinPhi,
          r0 * Math.sin(lat0),
          rho0 * cosPhi,
          rho1 * sinPhi,
          r1 * Math.sin(lat1),
          rho1 * cosPhi
        );
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return geometry;
}

export function createSolarStormVisuals(
  ctx: SceneContext,
  signal: AbortSignal
): VisualLayer {
  const cmeGroup = new THREE.Group();
  cmeGroup.visible = false;
  ctx.scene.add(cmeGroup);

  let flareTexture = createGlowSpriteTexture(
    'rgba(255, 252, 230, 1)',
    'rgba(251, 146, 60, 0.55)'
  );
  const flareSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: flareTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: 0.95
    })
  );
  flareSprite.scale.set(22, 22, 1);
  cmeGroup.add(flareSprite);

  const cmeWaveMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 20, -0.58, 1.16, Math.PI * 0.28, Math.PI * 0.44),
    new THREE.ShaderMaterial({
      vertexShader: CME_VERTEX_SHADER,
      fragmentShader: CME_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  cmeGroup.add(cmeWaveMesh);

  const particleCount = 280;
  const rand = createSeededRandom(4409);
  const pPos = new Float32Array(particleCount * 3);
  const pCol = new Float32Array(particleCount * 3);
  const cmeParticleDirs = new Float32Array(particleCount * 3);
  const cmeParticleLag = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const yawOffset = (rand() - 0.5) * 0.98;
    const pitchOffset = (rand() - 0.5) * 0.52;
    const cosP = Math.cos(pitchOffset);
    cmeParticleDirs[i * 3] = cosP * Math.cos(yawOffset);
    cmeParticleDirs[i * 3 + 1] = Math.sin(pitchOffset);
    cmeParticleDirs[i * 3 + 2] = cosP * Math.sin(yawOffset);
    cmeParticleLag[i] = rand() * 0.56;

    const heat = rand();
    pCol[i * 3] = 1.0;
    pCol[i * 3 + 1] = 0.52 + heat * 0.42;
    pCol[i * 3 + 2] = 0.14 + heat * 0.58;
  }

  let particleTexture = createStarDotTexture();
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const cmeParticles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      size: 2.3,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  cmeGroup.add(cmeParticles);

  const magGroup = new THREE.Group();
  magGroup.visible = false;
  ctx.earthSystemGroup.add(magGroup);

  const bowGeo = new THREE.SphereGeometry(
    VISUAL_SCALES.EARTH_VISUAL_RADIUS * 2.15,
    32,
    20,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.58
  );
  bowGeo.rotateX(Math.PI / 2);
  const bowShockMesh = new THREE.Mesh(
    bowGeo,
    new THREE.ShaderMaterial({
      vertexShader: BOW_SHOCK_VERTEX_SHADER,
      fragmentShader: BOW_SHOCK_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  magGroup.add(bowShockMesh);

  const fieldLines = new THREE.LineSegments(
    buildDipoleFieldLines(VISUAL_SCALES.EARTH_VISUAL_RADIUS),
    new THREE.LineBasicMaterial({
      color: 0x5eb8ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  magGroup.add(fieldLines);

  const r = VISUAL_SCALES.EARTH_VISUAL_RADIUS;
  const auroraMatNorth = new THREE.ShaderMaterial({
    vertexShader: AURORA_VERTEX_SHADER,
    fragmentShader: AURORA_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 }
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const auroraNorthMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.62, r * 0.44, r * 0.34, 48, 1, true),
    auroraMatNorth
  );
  auroraNorthMesh.position.y = r * 0.9;
  magGroup.add(auroraNorthMesh);

  const auroraMatSouth = new THREE.ShaderMaterial({
    vertexShader: AURORA_VERTEX_SHADER,
    fragmentShader: AURORA_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 }
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const auroraSouthMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.44, r * 0.62, r * 0.34, 48, 1, true),
    auroraMatSouth
  );
  auroraSouthMesh.position.y = -r * 0.9;
  magGroup.add(auroraSouthMesh);

  const unshieldedGlowMesh = new THREE.Mesh(
    new THREE.SphereGeometry(r * 1.24, 32, 24),
    new THREE.ShaderMaterial({
      vertexShader: UNSHIELDED_GLOW_VERTEX_SHADER,
      fragmentShader: UNSHIELDED_GLOW_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  unshieldedGlowMesh.visible = false;
  magGroup.add(unshieldedGlowMesh);

  const tailGeo = new THREE.CylinderGeometry(r * 0.95, r * 1.85, r * 5.2, 32, 1, true);
  tailGeo.rotateX(Math.PI / 2);
  tailGeo.translate(0, 0, -r * 2.75);
  const atmoEscapeTailMesh = new THREE.Mesh(
    tailGeo,
    new THREE.ShaderMaterial({
      vertexShader: ESCAPE_TAIL_VERTEX_SHADER,
      fragmentShader: ESCAPE_TAIL_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0 }
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  atmoEscapeTailMesh.visible = false;
  magGroup.add(atmoEscapeTailMesh);

  ctx.renderer.domElement.addEventListener(
    'webglcontextrestored',
    () => {
      const oldFlare = flareTexture;
      const oldParticle = particleTexture;
      flareTexture = createGlowSpriteTexture(
        'rgba(255, 252, 230, 1)',
        'rgba(251, 146, 60, 0.55)'
      );
      particleTexture = createStarDotTexture();
      flareSprite.material.map = flareTexture;
      flareSprite.material.needsUpdate = true;
      cmeParticles.material.map = particleTexture;
      cmeParticles.material.needsUpdate = true;
      oldFlare.dispose();
      oldParticle.dispose();
    },
    { signal }
  );

  const clear = (): void => {
    cmeGroup.visible = false;
    magGroup.visible = false;
    cmeWaveMesh.material.uniforms.uOpacity.value = 0;
    bowShockMesh.material.uniforms.uIntensity.value = 0;
    fieldLines.material.opacity = 0;
    auroraNorthMesh.material.uniforms.uIntensity.value = 0;
    auroraSouthMesh.material.uniforms.uIntensity.value = 0;
    unshieldedGlowMesh.visible = false;
    unshieldedGlowMesh.material.uniforms.uIntensity.value = 0;
    atmoEscapeTailMesh.visible = false;
    atmoEscapeTailMesh.material.uniforms.uIntensity.value = 0;
  };

  const update = (state: SimulationState): void => {
    const storm = state.solarStorm;
    if (!storm.active) {
      cmeGroup.visible = false;
      magGroup.visible = false;
      return;
    }

    const cmeFade = Math.max(0, 1 - Math.max(0, storm.frontAU - 2.2) / 2.6);
    cmeGroup.visible = cmeFade > 0.01;
    if (cmeGroup.visible) {
      const sunUnits = Math.max(1.25, state.sun.visualRadiusAU * VISUAL_SCALES.AU_TO_UNITS);
      const showFlare = storm.elapsedSec < 2.8;
      flareSprite.visible = showFlare;
      if (showFlare) {
        const flareFade = Math.max(0, 1 - storm.elapsedSec / 2.8);
        const pulse = 1.0 + 0.25 * Math.sin(storm.elapsedSec * 9.0);
        flareSprite.position.set(
          storm.dirX * sunUnits * 1.02,
          0,
          storm.dirZ * sunUnits * 1.02
        );
        const s = 18 + 18 * flareFade * pulse;
        flareSprite.scale.set(s, s, 1);
        flareSprite.material.opacity = flareFade * 0.95;
      }

      const waveRadius = storm.frontAU * VISUAL_SCALES.AU_TO_UNITS;
      const waveYaw = Math.atan2(storm.dirZ, -storm.dirX);
      cmeWaveMesh.scale.setScalar(waveRadius);
      cmeWaveMesh.rotation.y = waveYaw;
      cmeWaveMesh.material.uniforms.uTime.value = storm.elapsedSec;
      cmeWaveMesh.material.uniforms.uOpacity.value = cmeFade * 0.9;

      const posAttr = cmeParticles.geometry.attributes.position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      const cosD = storm.dirX;
      const sinD = storm.dirZ;

      for (let i = 0; i < cmeParticleLag.length; i++) {
        const rAU = Math.max(0.12, storm.frontAU - cmeParticleLag[i]);
        const rUnits = rAU * VISUAL_SCALES.AU_TO_UNITS;
        const lx = cmeParticleDirs[i * 3];
        const ly = cmeParticleDirs[i * 3 + 1];
        const lz = cmeParticleDirs[i * 3 + 2];
        posArr[i * 3] = (lx * cosD - lz * sinD) * rUnits;
        posArr[i * 3 + 1] = ly * rUnits;
        posArr[i * 3 + 2] = (lx * sinD + lz * cosD) * rUnits;
      }
      posAttr.needsUpdate = true;
      cmeParticles.material.opacity = cmeFade * 0.85;
    }

    const showMag =
      !state.solar.engulfed &&
      (storm.impactIntensity > 0.01 || storm.auroraIntensity > 0.01);
    magGroup.visible = showMag;
    if (showMag) {
      magGroup.position.copy(ctx.earthMesh.position);
      const magScale =
        state.earthRadius *
        Math.max(0.75, Math.min(1.25, Math.pow(state.earthMass, 0.25)));
      magGroup.scale.setScalar(magScale);

      const sunYaw = Math.atan2(-state.solar.xAU, -state.solar.zAU);
      const isUnshielded = storm.unshieldedImpact || !state.magneticFieldEnabled;
      if (isUnshielded) {
        bowShockMesh.visible = false;
        fieldLines.visible = false;
        auroraNorthMesh.visible = false;
        auroraSouthMesh.visible = false;
        unshieldedGlowMesh.visible = true;
        unshieldedGlowMesh.rotation.y = sunYaw;
        unshieldedGlowMesh.material.uniforms.uTime.value = storm.elapsedSec;
        unshieldedGlowMesh.material.uniforms.uIntensity.value = Math.max(
          storm.impactIntensity,
          storm.auroraIntensity
        );
        atmoEscapeTailMesh.visible = storm.auroraIntensity > 0.02;
        atmoEscapeTailMesh.rotation.y = sunYaw;
        atmoEscapeTailMesh.material.uniforms.uTime.value = storm.elapsedSec;
        atmoEscapeTailMesh.material.uniforms.uIntensity.value = storm.auroraIntensity;
      } else {
        unshieldedGlowMesh.visible = false;
        atmoEscapeTailMesh.visible = false;
        bowShockMesh.visible = true;
        fieldLines.visible = true;
        auroraNorthMesh.visible = true;
        auroraSouthMesh.visible = true;
        bowShockMesh.rotation.y = sunYaw;
        bowShockMesh.material.uniforms.uTime.value = storm.elapsedSec;
        bowShockMesh.material.uniforms.uIntensity.value = storm.impactIntensity;

        fieldLines.rotation.y = sunYaw;
        fieldLines.material.opacity = storm.impactIntensity * 0.56;

        auroraNorthMesh.material.uniforms.uTime.value = storm.elapsedSec;
        auroraNorthMesh.material.uniforms.uIntensity.value = storm.auroraIntensity;
        auroraSouthMesh.material.uniforms.uTime.value = storm.elapsedSec;
        auroraSouthMesh.material.uniforms.uIntensity.value = storm.auroraIntensity;
      }
    }
  };

  return {
    update: (state, _dtSec) => update(state),
    clear,
    dispose: () => {
      clear();
      flareTexture.dispose();
      particleTexture.dispose();
      disposeObjectTree(cmeGroup);
      disposeObjectTree(magGroup);
    }
  };
}
