import * as THREE from 'three';
import { requireElement } from './dom';

interface PerformanceMemoryInfo {
  usedJSHeapSize: number;
  jsHeapSizeLimit: number;
}

interface PerformanceWithMemory extends Performance {
  memory?: PerformanceMemoryInfo;
}

interface DisjointTimerQueryExt {
  TIME_ELAPSED_EXT: number;
  GPU_DISJOINT_EXT: number;
}

export interface PerfMonitor {
  beginFrame: (now: number) => void;
  beginGpuPass: () => void;
  endGpuPass: () => void;
  endFrame: () => void;
  setVisible: (visible: boolean) => void;
}

export function createPerfMonitor(renderer: THREE.WebGLRenderer): PerfMonitor {
  const hud = requireElement('perf-hud');
  const fpsEl = requireElement('perf-fps');
  const ramEl = requireElement('perf-ram');
  const cpuEl = requireElement('perf-cpu');
  const gpuEl = requireElement('perf-gpu');

  renderer.info.autoReset = false;

  const gl = renderer.getContext();
  const isWebGL2 = gl instanceof WebGL2RenderingContext;
  const timerExt = isWebGL2
    ? (gl.getExtension('EXT_disjoint_timer_query_webgl2') as DisjointTimerQueryExt | null)
    : null;

  let visible = true;
  let windowStart = performance.now();
  let frameCount = 0;
  let frameCpuStart = 0;
  let cpuAccumMs = 0;
  let pendingQuery: WebGLQuery | null = null;
  let queryStartedThisFrame = false;
  let lastGpuMs: number | null = null;

  const pollGpuQuery = (): void => {
    if (!isWebGL2 || !timerExt || !pendingQuery || gl.isContextLost()) {
      return;
    }
    const available = gl.getQueryParameter(pendingQuery, gl.QUERY_RESULT_AVAILABLE) as boolean;
    const disjoint = gl.getParameter(timerExt.GPU_DISJOINT_EXT) as boolean;
    if (!available) {
      return;
    }
    if (!disjoint) {
      const elapsedNs = gl.getQueryParameter(pendingQuery, gl.QUERY_RESULT) as number;
      if (Number.isFinite(elapsedNs) && elapsedNs >= 0) {
        lastGpuMs = elapsedNs / 1_000_000;
      }
    }
    gl.deleteQuery(pendingQuery);
    pendingQuery = null;
  };

  return {
    beginFrame(now: number): void {
      frameCpuStart = performance.now();
      if (frameCount === 0 && now > 0) {
        windowStart = now;
      }
      pollGpuQuery();
    },

    beginGpuPass(): void {
      renderer.info.reset();
      queryStartedThisFrame = false;
      if (!isWebGL2 || !timerExt || pendingQuery || gl.isContextLost()) {
        return;
      }
      const query = gl.createQuery();
      if (!query) {
        return;
      }
      gl.beginQuery(timerExt.TIME_ELAPSED_EXT, query);
      pendingQuery = query;
      queryStartedThisFrame = true;
    },

    endGpuPass(): void {
      if (!isWebGL2 || !timerExt || !queryStartedThisFrame || gl.isContextLost()) {
        return;
      }
      gl.endQuery(timerExt.TIME_ELAPSED_EXT);
      queryStartedThisFrame = false;
    },

    endFrame(): void {
      const now = performance.now();
      cpuAccumMs += Math.max(0, now - frameCpuStart);
      frameCount++;

      const elapsedMs = now - windowStart;
      if (elapsedMs < 400) {
        return;
      }

      if (visible) {
        const fps = Math.round((frameCount * 1000) / Math.max(1, elapsedMs));
        fpsEl.textContent = `${fps}`;
        fpsEl.className =
          fps >= 50
            ? 'text-emerald-300 font-semibold'
            : fps >= 30
              ? 'text-[#f4b860] font-semibold'
              : 'text-red-300 font-semibold';

        const perfMem = (performance as PerformanceWithMemory).memory;
        if (perfMem && perfMem.usedJSHeapSize > 0) {
          ramEl.textContent = `${Math.round(perfMem.usedJSHeapSize / 1_048_576)} MB`;
        } else {
          ramEl.textContent = 'N/D';
        }

        const avgCpuMs = cpuAccumMs / Math.max(1, frameCount);
        const cpuBudgetPct = Math.min(100, Math.round((avgCpuMs / 16.67) * 100));
        cpuEl.textContent = `${cpuBudgetPct}% (${avgCpuMs.toFixed(1)}ms)`;
        cpuEl.className =
          cpuBudgetPct >= 80
            ? 'text-red-300 font-semibold'
            : cpuBudgetPct >= 45
              ? 'text-[#f4b860] font-semibold'
              : 'text-emerald-300 font-semibold';

        const calls = renderer.info.render.calls;
        const triangles = renderer.info.render.triangles;
        if (lastGpuMs !== null) {
          const gpuPct = Math.min(100, Math.round((lastGpuMs / 16.67) * 100));
          gpuEl.textContent = `${gpuPct}% · ${calls}c`;
          gpuEl.className =
            gpuPct >= 80
              ? 'text-red-300 font-semibold'
              : gpuPct >= 45
                ? 'text-[#f4b860] font-semibold'
                : 'text-emerald-300 font-semibold';
          gpuEl.parentElement?.setAttribute(
            'title',
            `GPU: ${lastGpuMs.toFixed(1)} ms (${gpuPct}% de 16.7 ms) · ${calls} draw calls · ${(triangles / 1000).toFixed(1)}k tri`
          );
        } else {
          gpuEl.textContent = `${calls}c · ${(triangles / 1000).toFixed(1)}k tri`;
          gpuEl.className = 'text-slate-100';
        }
      }

      windowStart = now;
      frameCount = 0;
      cpuAccumMs = 0;
    },

    setVisible(nextVisible: boolean): void {
      visible = nextVisible;
      hud.classList.toggle('hidden', !visible);
      hud.classList.toggle('md:flex', visible);
      if (!visible) {
        hud.classList.remove('flex');
      }
    }
  };
}
