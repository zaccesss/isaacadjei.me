export function hoursMinutes(minutes: number): string {
  const whole = Math.round(minutes)
  const h = Math.floor(whole / 60)
  const m = whole % 60
  if (h === 0) return `${m}m`
  return m === 0 ? `${h}h` : `${h}h\u00a0${m}m`
}
