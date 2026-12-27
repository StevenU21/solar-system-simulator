import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { OrbitStatus } from '../config/enums';
import { computeRocheDisruptionIntensity } from '../physics/orbitalMath';
import { SimulationState } from '../types/simulation';
import { createSeededRandom } from '../utils/random';
import { SceneContext } from './sceneSetup';
import { createStarDotTexture } from './textures/effectsTextures';
import { disposeObjectTree, VisualLayer } from './visualLayer';

const PARTICLE_COUNT = 180;
const CHUNK_COUNT = 28;

interface TidalChunk {
  mesh: THREE.Mesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial>;
  phase: number;
  speed: number;
  isInnerArm: boolean;
  spreadAngle: number;
  spreadFactor: number;
  baseScale: number;
  rotSpeed: THREE.Vector3;
}

export function createRocheTidalVisuals(
  sceneCtx: SceneContext,
  signal?: AbortSignal
): VisualLayer {
  const rand = createSeededRandom(88421);
  const group = new THREE.Group();
  group.visible = false;
  sceneCtx.earthSystemGroup.add(group);

  let dotTexture = createStarDotTexture();
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const pPhases = new Float32Array(PARTICLE_COUNT);
  const pSpeeds = new Float32Array(PARTICLE_COUNT);
  const pArms = new Uint8Array(PARTICLE_COUNT);
  const pSpreadAngles = new Float32Array(PARTICLE_COUNT);
  const pSpreadFactors = new Float32Array(PARTICLE_COUNT);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pPhases[i] = rand();
    pSpeeds[i] = 0.28 + rand() * 0.42;
    pArms[i] = i < Math.floor(PARTICLE_COUNT * 0.65) ? 1 : 0;
    pSpreadAngles[i] = rand() * Math.PI * 2;
    pSpreadFactors[i] = 0.18 + rand() * 0.82;
    colors[i * 3] = 0.85;
    colors[i * 3 + 1] = 0.82;
    colors[i * 3 + 2] = 0.78;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.34,
    map: dotTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  group.add(particles);

  const chunkGeo = new THREE.DodecahedronGeometry(0.11, 0);
  const chunks: TidalChunk[] = [];
  for (let i = 0; i < CHUNK_COUNT; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      emissive: 0xd9480f,
      emissiveIntensity: 0.25,
      roughness: 0.88,
      metalness: 0.05
    });
    const mesh = new THREE.Mesh(chunkGeo, mat);
    mesh.visible = false;
    group.add(mesh);
    chunks.push({
      mesh,
      phase: rand(),
      speed: 0.24 + rand() * 0.36,
      isInnerArm: i < Math.floor(CHUNK_COUNT * 0.68),
      spreadAngle: rand() * Math.PI * 2,
      spreadFactor: 0.2 + rand() * 0.8,
      baseScale: 0.45 + rand() * 0.95,
      rotSpeed: new THREE.Vector3(
        (rand() - 0.5) * 4.0,
        (rand() - 0.5) * 4.0,
        (rand() - 0.5) * 4.0
      )
    });
  }

  const handleContextRestored = (): void => {
    const nextTex = createStarDotTexture();
    if (particleMat.map) {
      particleMat.map.dispose();
    }
    particleMat.map = nextTex;
    particleMat.needsUpdate = true;
    dotTexture = nextTex;
  };
  sceneCtx.renderer.domElement.addEventListener(
    'webglcontextrestored',
    handleContextRestored,
    { signal }
  );

  const toEarth = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);
  const binormal = new THREE.Vector3();
  const coolCol = new THREE.Color(0xcbd5e1);
  const hotCol = new THREE.Color(0xf97316);

  let animTime = 0;

  const setHidden = (): void => {
    group.visible = false;
    for (let i = 0; i < chunks.length; i++) {
      chunks[i].mesh.visible = false;
    }
  };

  return {
    update: (state: SimulationState, dtSec: number) => {
      const stress = computeRocheDisruptionIntensity(state);
      if (
        stress <= 0.01 ||
        state.status === OrbitStatus.Collided ||
        state.solar.engulfed ||
        !sceneCtx.moonMesh.visible
      ) {
        setHidden();
        return;
      }

      group.visible = true;
      animTime += Math.max(0, dtSec);

      const moonPos = sceneCtx.moonMesh.position;
      const earthPos = sceneCtx.earthMesh.position;
      toEarth.subVectors(earthPos, moonPos);
      const dist = Math.max(0.05, toEarth.length());
      dir.copy(toEarth).divideScalar(dist);

      tangent.crossVectors(upVec, dir);
      if (tangent.lengthSq() < 1e-4) {
        tangent.set(1, 0, 0);
      } else {
        tangent.normalize();
      }
      binormal.crossVectors(dir, tangent).normalize();

      const breakup = Math.max(0, Math.min(1, state.rocheBreakupProgress));
      const moonVisR = VISUAL_SCALES.MOON_VISUAL_RADIUS * state.moonRadiusMultiplier;
      const earthVisR = VISUAL_SCALES.EARTH_VISUAL_RADIUS * state.earthRadius;
      const innerLen = Math.max(
        moonVisR * 1.1,
        (dist - earthVisR * 0.72) * (0.45 + 0.55 * stress) + dist * breakup * 0.68
      );
      const outerLen = Math.max(
        moonVisR * 0.85,
        moonVisR * (1.2 + 2.4 * stress + 2.8 * breakup)
      );
      const curveAmp = moonVisR * (0.55 + 1.45 * stress + 2.6 * breakup);
      const thicknessBase = moonVisR * (0.28 + 0.62 * stress + 0.48 * breakup);

      const orbitCenterR = Math.max(earthVisR * 1.42, dist * 0.96);
      const moonAngle = Math.atan2(moonPos.z - earthPos.z, moonPos.x - earthPos.x);
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      const colAttr = particleGeo.getAttribute('color') as THREE.BufferAttribute;
      const pArr = posAttr.array as Float32Array;
      const cArr = colAttr.array as Float32Array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const u = (pPhases[i] + animTime * pSpeeds[i] * (0.65 + stress * 0.95 + breakup * 0.4)) % 1;
        const isInner = pArms[i] === 1;
        const reach = isInner ? u * innerLen : -u * outerLen;
        const lateral =
          (isInner ? 1 : -1) * curveAmp * Math.pow(u, 1.45) +
          Math.cos(pSpreadAngles[i]) * thicknessBase * pSpreadFactors[i] * (0.35 + u * 0.9);
        const vertical =
          Math.sin(pSpreadAngles[i]) * thicknessBase * pSpreadFactors[i] * 0.42 * (0.4 + u * 0.7);
        const startOffset = isInner ? moonVisR * 0.65 : -moonVisR * 0.65;

        const baseX =
          moonPos.x +
          dir.x * (startOffset + reach) +
          tangent.x * lateral +
          binormal.x * vertical;
        const baseY =
          moonPos.y +
          dir.y * (startOffset + reach) +
          tangent.y * lateral +
          binormal.y * vertical;
        const baseZ =
          moonPos.z +
          dir.z * (startOffset + reach) +
          tangent.z * lateral +
          binormal.z * vertical;

        const wrapBlend = isInner ? breakup * Math.min(1, u * 1.35) * 0.85 : 0;
        const arcAngle = moonAngle + (0.2 + u * (1.2 + 2.4 * breakup));
        const arcR =
          orbitCenterR +
          (isInner ? -0.18 : 0.18) * dist +
          Math.cos(pSpreadAngles[i]) * thicknessBase * pSpreadFactors[i] * 0.7;
        const arcX = earthPos.x + Math.cos(arcAngle) * arcR;
        const arcY = earthPos.y + vertical * 0.45;
        const arcZ = earthPos.z + Math.sin(arcAngle) * arcR;

        pArr[i * 3] = baseX + (arcX - baseX) * wrapBlend;
        pArr[i * 3 + 1] = baseY + (arcY - baseY) * wrapBlend;
        pArr[i * 3 + 2] = baseZ + (arcZ - baseZ) * wrapBlend;

        const heat = Math.min(0.75, stress * (0.32 + 0.42 * (1 - u * 0.55)));
        cArr[i * 3] = coolCol.r + (hotCol.r - coolCol.r) * heat;
        cArr[i * 3 + 1] = coolCol.g + (hotCol.g - coolCol.g) * heat;
        cArr[i * 3 + 2] = coolCol.b + (hotCol.b - coolCol.b) * heat;
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      particleMat.opacity = Math.min(0.95, 0.28 + stress * 0.52 + breakup * 0.2);
      particleMat.size = 0.24 + 0.2 * stress * Math.min(1.8, state.moonRadiusMultiplier);

      const activeChunkCount = Math.max(
        5,
        Math.round(CHUNK_COUNT * Math.min(1, stress * 0.75 + breakup * 0.45))
      );
      for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];
        if (i >= activeChunkCount) {
          chunk.mesh.visible = false;
          continue;
        }
        chunk.mesh.visible = true;
        const u = (chunk.phase + animTime * chunk.speed * (0.6 + stress * 0.9 + breakup * 0.35)) % 1;
        const reach = chunk.isInnerArm ? u * innerLen : -u * outerLen;
        const startOffset = chunk.isInnerArm ? moonVisR * 0.68 : -moonVisR * 0.68;
        const lateral =
          (chunk.isInnerArm ? 1 : -1) * curveAmp * Math.pow(u, 1.45) +
          Math.cos(chunk.spreadAngle) * thicknessBase * chunk.spreadFactor * (0.25 + u * 0.75);
        const vertical =
          Math.sin(chunk.spreadAngle) * thicknessBase * chunk.spreadFactor * 0.38 * (0.35 + u * 0.6);

        const baseX =
          moonPos.x +
          dir.x * (startOffset + reach) +
          tangent.x * lateral +
          binormal.x * vertical;
        const baseY =
          moonPos.y +
          dir.y * (startOffset + reach) +
          tangent.y * lateral +
          binormal.y * vertical;
        const baseZ =
          moonPos.z +
          dir.z * (startOffset + reach) +
          tangent.z * lateral +
          binormal.z * vertical;

        const wrapBlend = chunk.isInnerArm ? breakup * Math.min(1, u * 1.35) * 0.85 : 0;
        const arcAngle = moonAngle + (0.2 + u * (1.2 + 2.4 * breakup));
        const arcR =
          orbitCenterR -
          0.16 * dist +
          Math.cos(chunk.spreadAngle) * thicknessBase * chunk.spreadFactor * 0.65;

        chunk.mesh.position.set(
          baseX + (earthPos.x + Math.cos(arcAngle) * arcR - baseX) * wrapBlend,
          baseY + (earthPos.y + vertical * 0.4 - baseY) * wrapBlend,
          baseZ + (earthPos.z + Math.sin(arcAngle) * arcR - baseZ) * wrapBlend
        );
        const scale =
          chunk.baseScale *
          (0.65 + 0.5 * stress + 0.3 * breakup) *
          Math.min(1.6, 0.65 + state.moonRadiusMultiplier * 0.35) *
          (1 - u * 0.35);
        chunk.mesh.scale.setScalar(scale);
        chunk.mesh.rotation.x += chunk.rotSpeed.x * dtSec;
        chunk.mesh.rotation.y += chunk.rotSpeed.y * dtSec;
        chunk.mesh.rotation.z += chunk.rotSpeed.z * dtSec;
        chunk.mesh.material.color.copy(coolCol).lerp(hotCol, stress * 0.42);
        chunk.mesh.material.emissiveIntensity = stress * 0.45 * (1 - u * 0.3);
      }
    },
    clear: setHidden,
    dispose: () => {
      dotTexture.dispose();
      disposeObjectTree(group);
    }
  };
}
