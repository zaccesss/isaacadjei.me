"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useTheme } from "next-themes"
import MapGL, { Marker, NavigationControl, Popup, type MapRef } from "react-map-gl/maplibre"
import { setWorkerUrl } from "maplibre-gl"
import { MAPLIBRE_VERSION } from "@/lib/ui/maplibre-version"
import "maplibre-gl/dist/maplibre-gl.css"
import { openFreeMapStyles, skyForView } from "@/lib/ui/map-styles"
import { Globe2, Map as MapIcon, Box, Square } from "lucide-react"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { groupCities, type City } from "@/lib/stats/city-clusters"

const TOOL = "relative inline-flex h-8 min-w-11 items-center justify-center gap-1 rounded border px-2.5 text-xs transition-colors after:absolute after:inset-x-0 after:-inset-y-[7px]"
const toolState = (on: boolean) => (on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")

setWorkerUrl(`/maplibre/${MAPLIBRE_VERSION}/maplibre-gl-worker.mjs`)

function readStored(key: string): string | null {
  if (typeof window === "undefined") return null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}
function writeStored(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // private browsing or storage disabled - the choice just stops persisting, no functional loss.
  }
}

function pinRadius(count: number, most: number, cities: number): number {
  return Math.max(cities > 1 ? 11 : 6, 6 + Math.sqrt(Math.min(1, count / most)) * 18)
}

const tracked = (count: number) => `${count.toLocaleString("en-GB")} opportunit${count === 1 ? "y" : "ies"} tracked`

export function PublicApplicationsMap() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const [points, setPoints] = useState<City[] | null>(null)
  const [total, setTotal] = useState<number | null>(null)
  const [clustering, setClustering] = useState(true)
  const [zoom, setZoom] = useState(3)
  const [globe, setGlobe] = useState(false)
  const [is3D, setIs3D] = useState(false)
  const mapRef = useRef<MapRef>(null)
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)")
  const touch = useMediaQuery("(pointer: coarse)")

  const STYLES = useMemo(() => openFreeMapStyles(), [])
  const [userStyle, setUserStyle] = useState<string | null>(() => {
    const v = readStored("publicApplicationsMap.style")
    return v && v !== "light" && v !== "dark" ? v : null
  })
  const style = (userStyle && userStyle in STYLES ? userStyle : null) ?? (resolvedTheme === "dark" ? "dark" : "light")
  function setStyleAndPersist(next: string) {
    setUserStyle(next)
    if (next === "light" || next === "dark") {
      try { window.localStorage.removeItem("publicApplicationsMap.style") } catch { /* storage disabled, nothing to clear */ }
    } else {
      writeStored("publicApplicationsMap.style", next)
    }
  }

  function toggle3D() {
    const next = !is3D
    setIs3D(next)
    mapRef.current?.easeTo({ pitch: next ? 45 : 0, duration: reduce ? 0 : 400 })
  }

  function setGlobeAndFit(next: boolean) {
    setGlobe(next)
    mapRef.current?.setSky(skyForView(next))
    mapRef.current?.easeTo({ zoom: zoom + (next ? 1.2 : -1.2), duration: reduce ? 0 : 400 })
  }

  useEffect(() => {
    const raf = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  const globeRef = useRef(globe)
  useEffect(() => { globeRef.current = globe }, [globe])
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map) return
    const applySky = () => map.setSky(skyForView(globeRef.current))
    map.on("style.load", applySky)
    applySky()
    return () => { map.off("style.load", applySky) }
  }, [mounted])

  const prevThemeRef = useRef<string | undefined>(undefined)
  useEffect(() => {
    const prev = prevThemeRef.current
    prevThemeRef.current = resolvedTheme
    if (prev === undefined || prev === resolvedTheme) return
    if (userStyle === "light" || userStyle === "dark") {
      /* eslint-disable react-hooks/set-state-in-effect */
      setUserStyle(null)
      /* eslint-enable react-hooks/set-state-in-effect */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedTheme])

  useEffect(() => {
    fetch("/api/stats/applications-locations")
      .then((r) => (r.ok ? r.json() : { total: 0, points: [] }))
      .then((d) => { setPoints(d.points ?? []); setTotal(d.total ?? 0) })
      .catch(() => { setPoints([]); setTotal(0) })
  }, [])

  const maxCount = useMemo(() => Math.max(1, ...(points ?? []).map((p) => p.count)), [points])

  const clusters = useMemo(() => {
    const pts = points ?? []
    return clustering ? groupCities(pts, zoom) : pts.map((p) => ({ lat: p.lat, lng: p.lng, count: p.count, items: [p] }))
  }, [points, zoom, clustering])

  const totalHeadline = (
    <p className="text-sm text-muted-foreground">
      {total === null ? (
        <span className="inline-block h-4 w-24 rounded bg-muted/60 align-middle" />
      ) : (
        <><span className="font-semibold text-foreground">{total.toLocaleString("en-GB")}</span> job opportunities tracked, all time</>
      )}
    </p>
  )

  if (points === null || !mounted) {
    return (
      <div className="space-y-3">
        {totalHeadline}
        <div className="h-[480px] w-full rounded-lg border border-border bg-muted/30" />
      </div>
    )
  }

  if (points.length === 0) {
    return (
      <div className="space-y-3">
        {totalHeadline}
        <p className="py-12 text-center text-sm text-muted-foreground">No location data yet.</p>
      </div>
    )
  }

  const busiest = points.reduce((a, p) => (p.count > a.count ? p : a))
  const hoveredCluster = clusters.find((c) => c.items.some((i) => i.location === hovered)) ?? null

  return (
    <div className="space-y-3">
      {totalHeadline}
      <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-3">
        <div className="flex flex-wrap items-center gap-x-1 gap-y-3">
          {Object.entries(STYLES).map(([key, s]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStyleAndPersist(key)}
              aria-pressed={style === key}
              className={`${TOOL} ${toolState(style === key)}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-1 gap-y-3">
          <button
            type="button"
            onClick={() => setGlobeAndFit(!globe)}
            title="Globe projection has a known MapLibre limitation where country/place labels can fail to render (github.com/maplibre/maplibre-gl-js#5025) - Flat is the reliable choice for readable labels"
            className={`${TOOL} ${toolState(globe)}`}
          >
            {globe ? <Globe2 aria-hidden className="h-3.5 w-3.5" /> : <MapIcon aria-hidden className="h-3.5 w-3.5" />}
            {globe ? "Globe" : "Flat"}
          </button>
          <button
            type="button"
            onClick={toggle3D}
            title="Toggle 2D/3D tilt"
            className={`${TOOL} ${toolState(is3D)}`}
          >
            {is3D ? <Box aria-hidden className="h-3.5 w-3.5" /> : <Square aria-hidden className="h-3.5 w-3.5" />}
            {is3D ? "3D" : "2D"}
          </button>
          <button
            type="button"
            onClick={() => setClustering((c) => !c)}
            title={clustering ? "Show every city's own pin, unclustered" : "Group nearby cities into clusters"}
            className={`${TOOL} ${toolState(!clustering)}`}
          >
            {clustering ? "Clustered" : "All pins"}
          </button>
        </div>
      </div>
      <div className="h-[480px] w-full overflow-hidden rounded-lg border border-border [&_.maplibregl-cooperative-gesture-screen]:bg-black/75! [&_.maplibregl-cooperative-gesture-screen]:text-base! pointer-coarse:[&_.maplibregl-ctrl-group_button]:size-11!">
        <MapGL
          ref={mapRef}
          initialViewState={{ latitude: busiest.lat, longitude: busiest.lng, zoom: 3 }}
          cooperativeGestures={touch}
          onClick={() => setHovered(null)}
          mapStyle={STYLES[style as keyof typeof STYLES].url}
          styleDiffing={false}
          projection={globe ? "globe" : "mercator"}
          style={{ width: "100%", height: "100%" }}
          renderWorldCopies={false}
          onMove={(e) => setZoom(e.viewState.zoom)}
          dragPan
          dragRotate
          scrollZoom
          doubleClickZoom
          touchZoomRotate
          touchPitch
          keyboard
        >
          <NavigationControl position="top-right" visualizePitch showCompass showZoom />
          {clusters.map((cluster) => {
            const city = cluster.items[0].location
            const cities = cluster.items.length
            const size = pinRadius(cluster.count, maxCount, cities) * 2
            return (
              <Marker key={city} latitude={cluster.lat} longitude={cluster.lng}>
                <button
                  type="button"
                  aria-label={cities > 1 ? `${city} and ${cities - 1} nearby, ${tracked(cluster.count)}, zoom in` : `${city}, ${tracked(cluster.count)}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (cities === 1) return setHovered(city)
                    setHovered(null)
                    mapRef.current?.easeTo({ center: [cluster.lng, cluster.lat], zoom: zoom + 2.5, duration: reduce ? 0 : 500 })
                  }}
                  className="relative flex cursor-pointer items-center justify-center rounded-full border border-primary-foreground/40 bg-primary/85 transition-colors after:absolute after:left-1/2 after:top-1/2 after:size-full after:min-h-11 after:min-w-11 after:-translate-1/2 after:rounded-full hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  style={{ width: size, height: size }}
                  onMouseEnter={() => setHovered(city)}
                  onMouseLeave={() => setHovered((h) => (h === city ? null : h))}
                  onFocus={() => setHovered(city)}
                  onBlur={() => setHovered((h) => (h === city ? null : h))}
                >
                  {cities > 1 && <span className="text-xs font-semibold text-primary-foreground">{cities}</span>}
                </button>
              </Marker>
            )
          })}
          {hoveredCluster && (
            <Popup
              latitude={hoveredCluster.lat}
              longitude={hoveredCluster.lng}
              closeButton={false}
              closeOnClick={false}
              offset={pinRadius(hoveredCluster.count, maxCount, hoveredCluster.items.length) + 4}
            >
              <div className="space-y-1 text-xs text-neutral-700">
                {hoveredCluster.items.length === 1 ? (
                  <>
                    <p className="font-semibold text-black">{hoveredCluster.items[0].location}</p>
                    <p>{tracked(hoveredCluster.items[0].count)}</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-black">{hoveredCluster.items.length} cities, {tracked(hoveredCluster.count)}</p>
                    {hoveredCluster.items.slice(0, 5).map((i) => (
                      <p key={i.location}>{i.location}: {i.count.toLocaleString("en-GB")}</p>
                    ))}
                    {hoveredCluster.items.length > 5 && <p>and {hoveredCluster.items.length - 5} more</p>}
                  </>
                )}
              </div>
            </Popup>
          )}
        </MapGL>
      </div>
      <p className="text-sm text-muted-foreground">
        {clustering ? "A circle with a number is a group of nearby cities. Press it to zoom in. " : ""}
        Point at, tap or focus a pin for its count. {touch ? "Two fingers move the map. " : ""}
        {clustering ? "The Clustered button gives every city its own pin." : "The All pins button groups nearby cities again."}
      </p>
    </div>
  )
}
