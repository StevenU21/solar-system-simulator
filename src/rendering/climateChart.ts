import { SimulationState } from '../types/simulation';

export function renderClimateChart(
  canvas: HTMLCanvasElement,
  state: SimulationState
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  const w = canvas.width;
  const h = canvas.height;
  const padTop = 8;
  const padBottom = 8;
  const padX = 2;
  const plotH = h - padTop - padBottom;
  const plotW = w - padX * 2;

  ctx.fillStyle = '#0a1224';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 2; i++) {
    const y = padTop + (plotH * i) / 2;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(w - padX, y);
    ctx.stroke();
  }

  const history = state.climate.history;
  if (history.length === 0) {
    return;
  }

  let minTemp = -30;
  let maxTemp = 50;
  for (const point of history) {
    if (point.tempC < minTemp) {
      minTemp = point.tempC;
    }
    if (point.tempC > maxTemp) {
      maxTemp = point.tempC;
    }
  }
  minTemp -= 5;
  maxTemp += 5;
  const tempSpan = Math.max(1, maxTemp - minTemp);

  if (minTemp < 0 && maxTemp > 0) {
    const zeroY = padTop + plotH - ((0 - minTemp) / tempSpan) * plotH;
    ctx.save();
    ctx.setLineDash([2, 3]);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.beginPath();
    ctx.moveTo(padX, zeroY);
    ctx.lineTo(w - padX, zeroY);
    ctx.stroke();
    ctx.restore();
  }

  const xAt = (index: number): number => {
    if (history.length === 1) {
      return padX + plotW;
    }
    return padX + (index / (history.length - 1)) * plotW;
  };
  const yLifeAt = (life: number): number =>
    padTop + plotH - (Math.max(0, Math.min(100, life)) / 100) * plotH;
  const yTempAt = (temp: number): number =>
    padTop + plotH - ((temp - minTemp) / tempSpan) * plotH;

  if (history.length > 1) {
    ctx.beginPath();
    ctx.moveTo(xAt(0), padTop + plotH);
    for (let i = 0; i < history.length; i++) {
      ctx.lineTo(xAt(i), yLifeAt(history[i].lifeProb));
    }
    ctx.lineTo(xAt(history.length - 1), padTop + plotH);
    ctx.closePath();
    ctx.fillStyle = 'rgba(63, 185, 122, 0.12)';
    ctx.fill();

    ctx.beginPath();
    for (let i = 0; i < history.length; i++) {
      const x = xAt(i);
      const y = yLifeAt(history[i].lifeProb);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.strokeStyle = '#3fb97a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i < history.length; i++) {
      const x = xAt(i);
      const y = yTempAt(history[i].tempC);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.strokeStyle = '#67b7ff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const last = history[history.length - 1];
  const lastX = xAt(history.length - 1);

  ctx.fillStyle = '#3fb97a';
  ctx.beginPath();
  ctx.arc(lastX, yLifeAt(last.lifeProb), 2.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#67b7ff';
  ctx.beginPath();
  ctx.arc(lastX, yTempAt(last.tempC), 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
  ctx.font = '8px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`${Math.round(maxTemp)}°`, 4, 10);
  ctx.fillText(`${Math.round(minTemp)}°`, 4, h - 3);
}
