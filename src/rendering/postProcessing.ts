import * as THREE from 'three';
import { SceneContext } from './sceneSetup';

export interface PostProcessingContext {
  isEnabled: () => boolean;
  setEnabled: (enabled: boolean) => void;
  render: () => void;
  dispose: () => void;
}

interface BloomSizes {
  sceneW: number;
  sceneH: number;
  w1: number;
  h1: number;
  w2: number;
  h2: number;
  w3: number;
  h3: number;
}

const FULLSCREEN_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const HIGH_PASS_FRAGMENT_SHADER = `
uniform sampler2D tDiffuse;
uniform float uThresholdLow;
uniform float uThresholdHigh;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tDiffuse, vUv).rgb;
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float peak = max(c.r, max(c.g, c.b));
  float brightness = max(luma, peak * 0.85);
  float gate = smoothstep(uThresholdLow, uThresholdHigh, brightness);
  gl_FragColor = vec4(c * gate, 1.0);
}
`;

const BLUR_FRAGMENT_SHADER = `
uniform sampler2D tDiffuse;
uniform vec2 uTexelStep;
varying vec2 vUv;
void main() {
  vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
  vec2 off1 = uTexelStep * 1.3846153846;
  vec2 off2 = uTexelStep * 3.2307692308;
  sum += texture2D(tDiffuse, vUv + off1).rgb * 0.3162162162;
  sum += texture2D(tDiffuse, vUv - off1).rgb * 0.3162162162;
  sum += texture2D(tDiffuse, vUv + off2).rgb * 0.0702702703;
  sum += texture2D(tDiffuse, vUv - off2).rgb * 0.0702702703;
  gl_FragColor = vec4(sum, 1.0);
}
`;

const COMPOSITE_FRAGMENT_SHADER = `
uniform sampler2D tMip1;
uniform sampler2D tMip2;
uniform sampler2D tMip3;
uniform float uStrength;
varying vec2 vUv;
void main() {
  vec3 bloom = texture2D(tMip1, vUv).rgb * 0.24
    + texture2D(tMip2, vUv).rgb * 0.48
    + texture2D(tMip3, vUv).rgb * 0.56;
  bloom *= uStrength;
  bloom = bloom / (vec3(1.0) + bloom * 0.55);
  float peak = max(bloom.r, max(bloom.g, bloom.b));
  bloom *= smoothstep(0.002, 0.014, peak);
  gl_FragColor = vec4(pow(max(bloom, vec3(0.0)), vec3(0.86)), 1.0);
}
`;

function computeBloomSizes(viewportW: number, viewportH: number): BloomSizes {
  const safeW = Math.max(1, viewportW);
  const safeH = Math.max(1, viewportH);
  const scale = Math.min(0.25, 480 / safeW, 270 / safeH);
  const sceneW = Math.max(96, Math.round(safeW * scale));
  const sceneH = Math.max(54, Math.round(safeH * scale));
  const w1 = Math.max(48, Math.round(sceneW * 0.5));
  const h1 = Math.max(27, Math.round(sceneH * 0.5));
  const w2 = Math.max(24, Math.round(w1 * 0.5));
  const h2 = Math.max(14, Math.round(h1 * 0.5));
  const w3 = Math.max(12, Math.round(w2 * 0.5));
  const h3 = Math.max(7, Math.round(h2 * 0.5));
  return { sceneW, sceneH, w1, h1, w2, h2, w3, h3 };
}

function createTarget(
  width: number,
  height: number,
  type: THREE.TextureDataType,
  depthBuffer: boolean
): THREE.WebGLRenderTarget {
  return new THREE.WebGLRenderTarget(width, height, {
    type,
    samples: 0,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    generateMipmaps: false,
    depthBuffer,
    stencilBuffer: false
  });
}

export function createPostProcessing(
  ctx: SceneContext,
  initialEnabled = true
): PostProcessingContext {
  let enabled = initialEnabled;

  const gl = ctx.renderer.getContext();
  const supportsHalfFloatRT =
    ctx.renderer.capabilities.isWebGL2 &&
    Boolean(
      gl.getExtension('EXT_color_buffer_float') ||
        gl.getExtension('EXT_color_buffer_half_float')
    );
  const rtType = supportsHalfFloatRT ? THREE.HalfFloatType : THREE.UnsignedByteType;

  let sizes = computeBloomSizes(window.innerWidth, window.innerHeight);

  const sceneTarget = createTarget(sizes.sceneW, sizes.sceneH, rtType, true);
  const mip1A = createTarget(sizes.w1, sizes.h1, rtType, false);
  const mip1B = createTarget(sizes.w1, sizes.h1, rtType, false);
  const mip2A = createTarget(sizes.w2, sizes.h2, rtType, false);
  const mip2B = createTarget(sizes.w2, sizes.h2, rtType, false);
  const mip3A = createTarget(sizes.w3, sizes.h3, rtType, false);
  const mip3B = createTarget(sizes.w3, sizes.h3, rtType, false);

  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quadScene = new THREE.Scene();

  const highPassMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: sceneTarget.texture },
      uThresholdLow: { value: 0.36 },
      uThresholdHigh: { value: 0.62 }
    },
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: HIGH_PASS_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false
  });

  const blurMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: null },
      uTexelStep: { value: new THREE.Vector2(1 / sizes.w1, 0) }
    },
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: BLUR_FRAGMENT_SHADER,
    depthTest: false,
    depthWrite: false
  });

  const compositeMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tMip1: { value: mip1A.texture },
      tMip2: { value: mip2A.texture },
      tMip3: { value: mip3A.texture },
      uStrength: { value: 0.64 }
    },
    vertexShader: FULLSCREEN_VERTEX_SHADER,
    fragmentShader: COMPOSITE_FRAGMENT_SHADER,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthTest: false,
    depthWrite: false
  });

  const quadMesh = new THREE.Mesh(quadGeo, highPassMaterial);
  quadMesh.frustumCulled = false;
  quadScene.add(quadMesh);

  const prevClearColor = new THREE.Color();

  const renderQuadTo = (
    target: THREE.WebGLRenderTarget | null,
    material: THREE.ShaderMaterial
  ): void => {
    quadMesh.material = material;
    ctx.renderer.setRenderTarget(target);
    ctx.renderer.render(quadScene, quadCamera);
  };

  const syncSize = (): void => {
    sizes = computeBloomSizes(window.innerWidth, window.innerHeight);
    sceneTarget.setSize(sizes.sceneW, sizes.sceneH);
    mip1A.setSize(sizes.w1, sizes.h1);
    mip1B.setSize(sizes.w1, sizes.h1);
    mip2A.setSize(sizes.w2, sizes.h2);
    mip2B.setSize(sizes.w2, sizes.h2);
    mip3A.setSize(sizes.w3, sizes.h3);
    mip3B.setSize(sizes.w3, sizes.h3);
  };

  window.addEventListener('resize', syncSize);
  ctx.renderer.domElement.addEventListener('webglcontextrestored', syncSize);

  return {
    isEnabled: () => enabled,
    setEnabled: (nextEnabled) => {
      enabled = nextEnabled;
    },
    render: () => {
      ctx.renderer.setRenderTarget(null);
      ctx.renderer.render(ctx.scene, ctx.camera);
      if (!enabled) {
        return;
      }

      const prevBackground = ctx.scene.background;
      const prevDeepSpaceVisible = ctx.deepSpace.group.visible;
      const prevSunIntensity = ctx.sunLight.intensity;
      const prevIntruderIntensity = ctx.intruderLight.intensity;
      const prevAutoClear = ctx.renderer.autoClear;
      const prevClearAlpha = ctx.renderer.getClearAlpha();
      ctx.renderer.getClearColor(prevClearColor);

      try {
        ctx.scene.background = null;
        ctx.deepSpace.group.visible = false;
        ctx.sunLight.intensity = 0;
        ctx.intruderLight.intensity = 0;
        ctx.renderer.setClearColor(0x000000, 0);
        ctx.renderer.autoClear = true;
        ctx.renderer.setRenderTarget(sceneTarget);
        ctx.renderer.render(ctx.scene, ctx.camera);

        ctx.scene.background = prevBackground;
        ctx.deepSpace.group.visible = prevDeepSpaceVisible;
        ctx.sunLight.intensity = prevSunIntensity;
        ctx.intruderLight.intensity = prevIntruderIntensity;

        highPassMaterial.uniforms.tDiffuse.value = sceneTarget.texture;
        renderQuadTo(mip1A, highPassMaterial);

        blurMaterial.uniforms.tDiffuse.value = mip1A.texture;
        blurMaterial.uniforms.uTexelStep.value.set(1 / sizes.w1, 0);
        renderQuadTo(mip1B, blurMaterial);
        blurMaterial.uniforms.tDiffuse.value = mip1B.texture;
        blurMaterial.uniforms.uTexelStep.value.set(0, 1 / sizes.h1);
        renderQuadTo(mip1A, blurMaterial);

        blurMaterial.uniforms.tDiffuse.value = mip1A.texture;
        blurMaterial.uniforms.uTexelStep.value.set(1.35 / sizes.w2, 0);
        renderQuadTo(mip2B, blurMaterial);
        blurMaterial.uniforms.tDiffuse.value = mip2B.texture;
        blurMaterial.uniforms.uTexelStep.value.set(0, 1.35 / sizes.h2);
        renderQuadTo(mip2A, blurMaterial);

        blurMaterial.uniforms.tDiffuse.value = mip2A.texture;
        blurMaterial.uniforms.uTexelStep.value.set(1.6 / sizes.w3, 0);
        renderQuadTo(mip3B, blurMaterial);
        blurMaterial.uniforms.tDiffuse.value = mip3B.texture;
        blurMaterial.uniforms.uTexelStep.value.set(0, 1.6 / sizes.h3);
        renderQuadTo(mip3A, blurMaterial);

        ctx.renderer.autoClear = false;
        renderQuadTo(null, compositeMaterial);
      } finally {
        ctx.scene.background = prevBackground;
        ctx.deepSpace.group.visible = prevDeepSpaceVisible;
        ctx.sunLight.intensity = prevSunIntensity;
        ctx.intruderLight.intensity = prevIntruderIntensity;
        ctx.renderer.setClearColor(prevClearColor, prevClearAlpha);
        ctx.renderer.autoClear = prevAutoClear;
        ctx.renderer.setRenderTarget(null);
      }
    },
    dispose: () => {
      window.removeEventListener('resize', syncSize);
      ctx.renderer.domElement.removeEventListener('webglcontextrestored', syncSize);
      sceneTarget.dispose();
      mip1A.dispose();
      mip1B.dispose();
      mip2A.dispose();
      mip2B.dispose();
      mip3A.dispose();
      mip3B.dispose();
      highPassMaterial.dispose();
      blurMaterial.dispose();
      compositeMaterial.dispose();
      quadGeo.dispose();
    }
  };
}
