import { describe, expect, it } from "vitest"
import { PIN_GAP, groupCities, worldPixel } from "@/lib/stats/city-clusters"

const CITIES = [
  { location: "Reading", lat: 51.45, lng: -0.97, count: 40 },
  { location: "London", lat: 51.51, lng: -0.13, count: 3000 },
  { location: "Edinburgh", lat: 55.95, lng: -3.19, count: 120 },
  { location: "Paris", lat: 48.86, lng: 2.35, count: 60 },
  { location: "New York", lat: 40.71, lng: -74.01, count: 300 },
  { location: "Singapore", lat: 1.35, lng: 103.82, count: 89 },
]
const apart = (zoom: number) => {
  const at = groupCities(CITIES, zoom).map((g) => worldPixel(g.lat, g.lng, zoom))
  return Math.min(...at.flatMap((a, i) => at.slice(i + 1).map((b) => Math.hypot(a.x - b.x, a.y - b.y))))
}

describe("groupCities", () => {
  it("never leaves two pins closer than the gap, where one press area would cover another", () => {
    for (let zoom = 0; zoom <= 12; zoom += 0.5) if (groupCities(CITIES, zoom).length > 1) expect(apart(zoom)).toBeGreaterThanOrEqual(PIN_GAP)
  })

  it("puts a group on its busiest city and adds up its figures", () => {
    const [first] = groupCities(CITIES, 3)
    expect(first).toMatchObject({ lat: 51.51, lng: -0.13 })
    expect(first.items.map((c) => c.location)).toContain("Reading")
    expect(first.count).toBe(first.items.reduce((t, c) => t + c.count, 0))
  })

  it("gives every city its own pin once the map is close enough and loses none on the way", () => {
    expect(groupCities(CITIES, 9)).toHaveLength(CITIES.length)
    for (const zoom of [1, 3, 5]) expect(groupCities(CITIES, zoom).flatMap((g) => g.items)).toHaveLength(CITIES.length)
  })
})

describe("worldPixel", () => {
  it("puts the middle of the world in the middle of the picture and north above south", () => {
    expect(worldPixel(0, 0, 1)).toEqual({ x: 512, y: 512 })
    expect(worldPixel(51.5, 0, 1).y).toBeLessThan(worldPixel(40, 0, 1).y)
  })
})
