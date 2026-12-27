import * as THREE from 'three';
import { VISUAL_SCALES } from '../config/constants';
import { AsteroidBeltState } from '../physics/asteroidBelt';

export interface AsteroidBeltVisual {
  mesh: THREE.InstancedMesh<THREE.DodecahedronGeometry, THREE.MeshStandardMaterial>;
  sync: (belt: AsteroidBeltState) => void;
  dispose: () => void;
}

const dummy = new THREE.Object3D();

export function createAsteroidsVisual(
  scene: THREE.Scene,
  count: number
): AsteroidBeltVisual {
  const geometry = new THREE.DodecahedronGeometry(0.26, 0);
  const material = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xc2410c,
    emissiveIntensity: 0.45,
    roughness: 0.8
  });

  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const sync = (belt: AsteroidBeltState): void => {
    const limit = Math.min(count, belt.bodies.length);
    for (let i = 0; i < limit; i++) {
      const asteroid = belt.bodies[i];
      dummy.position.set(
        asteroid.xAU * VISUAL_SCALES.AU_TO_UNITS,
        asteroid.yOffset,
        asteroid.zAU * VISUAL_SCALES.AU_TO_UNITS
      );
      dummy.rotation.set(0, asteroid.rotY, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.count = limit;
    mesh.instanceMatrix.needsUpdate = true;
  };

  return {
    mesh,
    sync,
    dispose: () => {
      geometry.dispose();
      material.dispose();
      mesh.removeFromParent();
    }
  };
}
