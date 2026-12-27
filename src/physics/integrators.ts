export interface State2D {
  x: number;
  z: number;
  vx: number;
  vz: number;
}

export interface Accel2D {
  ax: number;
  az: number;
}

export interface RK42DOptions {
  maxIterations: number;
  getMaxStep: (x: number, z: number) => number;
  acceleration: (x: number, z: number) => Accel2D;
}

export function integrateRK42D(
  initial: State2D,
  dt: number,
  options: RK42DOptions
): State2D {
  let { x, z, vx, vz } = initial;
  let remaining = dt;
  let safetyIter = 0;

  while (remaining > 1e-6 && safetyIter < options.maxIterations) {
    safetyIter++;
    const h = Math.min(remaining, options.getMaxStep(x, z));

    const k1 = options.acceleration(x, z);
    const vx2 = vx + 0.5 * h * k1.ax;
    const vz2 = vz + 0.5 * h * k1.az;
    const k2 = options.acceleration(x + 0.5 * h * vx, z + 0.5 * h * vz);

    const vx3 = vx + 0.5 * h * k2.ax;
    const vz3 = vz + 0.5 * h * k2.az;
    const k3 = options.acceleration(x + 0.5 * h * vx2, z + 0.5 * h * vz2);

    const vx4 = vx + h * k3.ax;
    const vz4 = vz + h * k3.az;
    const k4 = options.acceleration(x + h * vx3, z + h * vz3);

    x += (h / 6) * (vx + 2 * vx2 + 2 * vx3 + vx4);
    z += (h / 6) * (vz + 2 * vz2 + 2 * vz3 + vz4);
    vx += (h / 6) * (k1.ax + 2 * k2.ax + 2 * k3.ax + k4.ax);
    vz += (h / 6) * (k1.az + 2 * k2.az + 2 * k3.az + k4.az);
    remaining -= h;
  }

  return { x, z, vx, vz };
}

export interface State3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
}

export interface Accel3D {
  ax: number;
  ay: number;
  az: number;
}

export interface RK43DOptions {
  maxIterations: number;
  getMaxStep: (x: number, y: number, z: number) => number;
  acceleration: (x: number, y: number, z: number) => Accel3D;
  onSubstep?: (state: State3D) => void;
}

export function integrateRK43D(
  initial: State3D,
  dt: number,
  options: RK43DOptions
): State3D {
  let { x, y, z, vx, vy, vz } = initial;
  let remaining = dt;
  let safetyIter = 0;

  while (remaining > 1e-6 && safetyIter < options.maxIterations) {
    safetyIter++;
    const h = Math.min(remaining, options.getMaxStep(x, y, z));

    const k1 = options.acceleration(x, y, z);
    const vx2 = vx + 0.5 * h * k1.ax;
    const vy2 = vy + 0.5 * h * k1.ay;
    const vz2 = vz + 0.5 * h * k1.az;
    const k2 = options.acceleration(x + 0.5 * h * vx, y + 0.5 * h * vy, z + 0.5 * h * vz);

    const vx3 = vx + 0.5 * h * k2.ax;
    const vy3 = vy + 0.5 * h * k2.ay;
    const vz3 = vz + 0.5 * h * k2.az;
    const k3 = options.acceleration(x + 0.5 * h * vx2, y + 0.5 * h * vy2, z + 0.5 * h * vz2);

    const vx4 = vx + h * k3.ax;
    const vy4 = vy + h * k3.ay;
    const vz4 = vz + h * k3.az;
    const k4 = options.acceleration(x + h * vx3, y + h * vy3, z + h * vz3);

    x += (h / 6) * (vx + 2 * vx2 + 2 * vx3 + vx4);
    y += (h / 6) * (vy + 2 * vy2 + 2 * vy3 + vy4);
    z += (h / 6) * (vz + 2 * vz2 + 2 * vz3 + vz4);
    vx += (h / 6) * (k1.ax + 2 * k2.ax + 2 * k3.ax + k4.ax);
    vy += (h / 6) * (k1.ay + 2 * k2.ay + 2 * k3.ay + k4.ay);
    vz += (h / 6) * (k1.az + 2 * k2.az + 2 * k3.az + k4.az);

    if (options.onSubstep) {
      options.onSubstep({ x, y, z, vx, vy, vz });
    }
    remaining -= h;
  }

  return { x, y, z, vx, vy, vz };
}
