import * as THREE from 'three';
import { SimulationState } from '../types/simulation';

export interface VisualLayer {
  update: (state: SimulationState, dtSec: number) => void;
  clear: () => void;
  dispose: () => void;
}

export interface VisualLayerRegistry<
  T extends Record<string, VisualLayer> = Record<string, VisualLayer>
> {
  readonly layers: readonly VisualLayer[];
  readonly byId: Readonly<T>;
  clearAll: () => void;
  updateAll: (state: SimulationState, dtSec: number) => void;
  disposeAll: () => void;
}

export function createVisualLayerRegistry<T extends Record<string, VisualLayer>>(
  byId: T
): VisualLayerRegistry<T> {
  const frozenById = Object.freeze({ ...byId }) as Readonly<T>;
  const layers: readonly VisualLayer[] = Object.freeze(Object.values(frozenById));

  return {
    layers,
    byId: frozenById,
    clearAll: () => {
      for (const layer of layers) {
        layer.clear();
      }
    },
    updateAll: (state, dtSec) => {
      for (const layer of layers) {
        layer.update(state, dtSec);
      }
    },
    disposeAll: () => {
      for (const layer of layers) {
        layer.dispose();
      }
    }
  };
}

export function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const candidate = obj as THREE.Object3D & {
      geometry?: THREE.BufferGeometry;
      material?: THREE.Material | THREE.Material[];
    };
    if (candidate.geometry) {
      candidate.geometry.dispose();
    }
    if (Array.isArray(candidate.material)) {
      for (const mat of candidate.material) {
        mat.dispose();
      }
    } else if (candidate.material) {
      candidate.material.dispose();
    }
  });
  root.removeFromParent();
}
