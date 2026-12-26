export function formatSignedCelsius(tempC: number): string {
  return `${tempC >= 0 ? '+' : ''}${tempC.toFixed(1)} °C`;
}

export function formatRoundedCelsius(tempC: number): string {
  return `${tempC >= 0 ? '+' : ''}${Math.round(tempC)} °C`;
}
