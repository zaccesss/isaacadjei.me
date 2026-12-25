const DAY = 86400000
export const CALENDAR_TOP = 26
export const CALENDAR_SIDE = 8

export function weekColumns(start: string, end: string): number {
  const first = new Date(start), days = Math.round((new Date(end).getTime() - first.getTime()) / DAY)
  return Math.floor((days + ((first.getUTCDay() + 6) % 7)) / 7) + 1
}

export function daySize(width: number, columns: number, size: number): number {
  const fits = (width - 2 * CALENDAR_SIDE) / columns
  return fits >= size - 2 ? Math.min(size, fits) : size
}
