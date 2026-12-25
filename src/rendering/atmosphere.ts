import * as THREE from 'three';

const ATMOSPHERE_VERTEX_SHADER = `
varying vec3 vViewNormal;
varying vec3 vViewDir;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vViewNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPosition.xyz);
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * mvPosition;
}
`;

const ATMOSPHERE_FRAGMENT_SHADER = `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uPower;

varying vec3 vViewNormal;
varying vec3 vViewDir;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  float ndotv = max(0.0, dot(normalize(vViewNormal), normalize(vViewDir)));
  float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), uPower);
  vec3 toSun = normalize(-vWorldPos);
  float sunSide = smoothstep(-0.35, 0.55, dot(normalize(vWorldNormal), toSun));
  float intensity = rim * mix(0.28, 1.15, sunSide);
  gl_FragColor = vec4(uColor, clamp(intensity * uOpacity, 0.0, 0.95));
}
`;

export function createAtmosphereMaterial(
  colorHex: number,
  opacity: number,
  power = 2.7
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
      uPower: { value: power }
    },
    vertexShader: ATMOSPHERE_VERTEX_SHADER,
    fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.FrontSide
  });
}

export function updateAtmosphereMaterial(
  material: THREE.ShaderMaterial,
  colorHex: number,
  opacity: number
): void {
  const colorUniform = material.uniforms.uColor.value as THREE.Color;
  colorUniform.setHex(colorHex);
  material.uniforms.uOpacity.value = opacity;
}
