export type City = { location: string; lat: number; lng: number; count: number }
export type CityGroup = { lat: number; lng: number; count: number; items: City[] }

export const PIN_GAP = 56

export function worldPixel(lat: number, lng: number, zoom: number): { x: number; y: number } {
  const size = 512 * 2 ** zoom
  const sin = Math.sin((Math.max(-85, Math.min(85, lat)) * Math.PI) / 180)
  return { x: ((lng + 180) / 360) * size, y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size }
}

export function groupCities(cities: City[], zoom: number, gap = PIN_GAP): CityGroup[] {
  const groups: (CityGroup & { x: number; y: number })[] = []
  for (const city of [...cities].sort((a, b) => b.count - a.count)) {
    const { x, y } = worldPixel(city.lat, city.lng, zoom)
    const near = groups.find((g) => Math.hypot(g.x - x, g.y - y) < gap)
    if (near) {
      near.items.push(city)
      near.count += city.count
    } else groups.push({ x, y, lat: city.lat, lng: city.lng, count: city.count, items: [city] })
  }
  return groups.map(({ lat, lng, count, items }) => ({ lat, lng, count, items }))
}
