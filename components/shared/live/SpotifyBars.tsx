"use client"

import { useEffect, useRef } from "react"
import { useAlbumColours } from "../media/useAlbumColours"
import { barMotion } from "@/lib/ui/bar-motion"

interface Props {
  playing: boolean
  albumArt?: string | null
  bpm?: number | null
  energy?: number | null
}

const HEIGHT = 110
const WAVE_Y = 16
const BAR_TOP = 32
const BAR_BOTTOM = HEIGHT - 4
const BAR_AREA_H = BAR_BOTTOM - BAR_TOP
const BAR_W = 5
const GAP = 3

type RGB = [number, number, number]

function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "")
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}
const lighten = (c: RGB, a: number): RGB => [c[0] + (255 - c[0]) * a, c[1] + (255 - c[1]) * a, c[2] + (255 - c[2]) * a]
const darken = (c: RGB, a: number): RGB => [c[0] * (1 - a), c[1] * (1 - a), c[2] * (1 - a)]
const rgba = (c: RGB, a: number) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${a})`

export default function SpotifyBars({ playing, albumArt, bpm = null, energy = null }: Props) {
  const colours = useAlbumColours(albumArt)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const playingRef = useRef(playing)
  const motionRef = useRef(barMotion(bpm, energy))
  const beatRef = useRef(0)
  const rgbRef = useRef<{ primary: RGB; secondary: RGB; accent: RGB } | null>(null)
  const themeRef = useRef<RGB>([99, 102, 241])
  const isDarkRef = useRef(true)
  const rafRef = useRef(0)
  const phasesRef = useRef<number[]>([])
  const tPrevRef = useRef(0)
  const intensityRef = useRef(0)
  const driftRef = useRef(0)
  const reduceRef = useRef(false)
  const onScreenRef = useRef(true)
  const wakeRef = useRef<() => void>(() => {})

  useEffect(() => {
    playingRef.current = playing
    wakeRef.current()
  }, [playing])

  useEffect(() => {
    motionRef.current = barMotion(bpm, energy)
  }, [bpm, energy])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const read = () => {
      reduceRef.current = mq.matches
      wakeRef.current()
    }
    read()
    mq.addEventListener("change", read)
    return () => mq.removeEventListener("change", read)
  }, [])

  useEffect(() => {
    rgbRef.current = colours
      ? { primary: hexToRgb(colours.primary), secondary: hexToRgb(colours.secondary), accent: hexToRgb(colours.accent) }
      : null
    wakeRef.current()
  }, [colours])

  useEffect(() => {
    const readIsDark = () => {
      try {
        const bg = getComputedStyle(document.documentElement).getPropertyValue("--background").trim()
        const l = parseFloat(bg.split(/\s+/)[2] ?? "100")
        isDarkRef.current = !Number.isNaN(l) && l < 50
      } catch { isDarkRef.current = false }
      wakeRef.current()
    }
    readIsDark()
    const mo = new MutationObserver(readIsDark)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] })
    return () => mo.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()
      if (v) {
        const probe = document.createElement("div")
        probe.style.color = `hsl(${v})`
        document.body.appendChild(probe)
        const m = getComputedStyle(probe).color.match(/\d+/g)
        document.body.removeChild(probe)
        if (m && m.length >= 3) themeRef.current = [Number(m[0]), Number(m[1]), Number(m[2])]
      }
    } catch {}

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let width = 0
    const resize = () => {
      width = canvas.clientWidth || 1
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(HEIGHT * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(() => {
      resize()
      wake()
    })
    ro.observe(canvas)

    const moving = () =>
      !reduceRef.current &&
      onScreenRef.current &&
      !document.hidden &&
      (playingRef.current || intensityRef.current > 0.01)

    const draw = (t: number) => {
      const still = reduceRef.current
      const dt = still ? 0 : tPrevRef.current ? Math.min((t - tPrevRef.current) / 1000, 0.05) : 0.016
      tPrevRef.current = t
      const target = playingRef.current ? 1 : 0
      intensityRef.current = still ? target : intensityRef.current + (target - intensityRef.current) * Math.min(1, dt * 3)
      if (!playingRef.current && intensityRef.current <= 0.01) intensityRef.current = 0
      const intensity = intensityRef.current
      driftRef.current += dt
      const isDark = isDarkRef.current

      const rgb = rgbRef.current
      const c1 = rgb?.primary ?? themeRef.current
      const c2 = rgb?.secondary ?? themeRef.current
      const c3 = rgb?.accent ?? c1

      ctx.clearRect(0, 0, width, HEIGHT)

      const barCount = Math.max(12, Math.floor((width + GAP) / (BAR_W + GAP)))
      const phases = phasesRef.current
      while (phases.length < barCount) phases.push((phases.length * 0.7) % (Math.PI * 2))

      const motion = motionRef.current
      beatRef.current = (beatRef.current + dt * motion.beats) % 1
      const lift = motion.lift(beatRef.current)
      const norms: number[] = new Array(barCount)
      for (let i = 0; i < barCount; i++) {
        phases[i] += dt * motion.rate(i) * (0.3 + 0.7 * intensity)
        const ph = phases[i]
        norms[i] = (Math.abs(Math.sin(ph)) * 0.8 + Math.abs(Math.sin(ph * 0.5 + i)) * 0.2) * lift
      }

      if (intensity > 0.02) {
        ctx.globalCompositeOperation = isDark ? "lighter" : "source-over"
        const glowA = (isDark ? 0.16 : 0.22) * intensity
        const blooms: { col: RGB; fx: number; fy: number }[] = [
          { col: c1, fx: 0.30 + 0.18 * Math.sin(driftRef.current * 0.6), fy: 0.72 },
          { col: c2, fx: 0.70 + 0.18 * Math.sin(driftRef.current * 0.5 + 2), fy: 0.6 },
          { col: c3, fx: 0.50 + 0.22 * Math.sin(driftRef.current * 0.4 + 4), fy: 0.82 },
        ]
        for (const b of blooms) {
          const cx = b.fx * width, cy = b.fy * HEIGHT
          const rad = Math.max(width * 0.28, 90)
          const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad)
          grd.addColorStop(0, rgba(b.col, glowA))
          grd.addColorStop(1, rgba(b.col, 0))
          ctx.fillStyle = grd
          ctx.fillRect(0, 0, width, HEIGHT)
        }
        ctx.globalCompositeOperation = "source-over"
      }

      const base = isDark ? lighten(c1, 0.12) : c1
      const tip = darken(c3, isDark ? 0.45 : 0.5)
      const barGrad = ctx.createLinearGradient(0, BAR_BOTTOM, 0, BAR_TOP)
      barGrad.addColorStop(0, rgba(base, 0.45 + 0.3 * intensity))
      barGrad.addColorStop(1, rgba(tip, 0.92))
      ctx.fillStyle = barGrad
      for (let i = 0; i < barCount; i++) {
        const h = Math.max(2, norms[i] * BAR_AREA_H * (0.15 + 0.85 * intensity))
        const x = i * (BAR_W + GAP)
        const y = BAR_BOTTOM - h
        const rr = Math.min(BAR_W / 2, h / 2)
        ctx.beginPath()
        ctx.moveTo(x, y + rr)
        ctx.arcTo(x, y, x + rr, y, rr)
        ctx.arcTo(x + BAR_W, y, x + BAR_W, y + rr, rr)
        ctx.lineTo(x + BAR_W, BAR_BOTTOM)
        ctx.lineTo(x, BAR_BOTTOM)
        ctx.closePath()
        ctx.fill()
      }

      const waveCol = isDark ? lighten(c3, 0.1) : c3
      const segs = Math.max(64, barCount)
      const freq = (Math.PI * 2 * 3) / width
      const phase = driftRef.current * motion.wave
      ctx.lineWidth = 2.3
      ctx.lineCap = "round"
      const yAt = (x: number) => {
        const bi = Math.min(barCount - 1, Math.max(0, Math.floor(x / (BAR_W + GAP))))
        const bn = norms[bi]
        const amp = (2.5 + bn * 8) * (0.25 + 0.75 * intensity)
        return WAVE_Y + Math.sin(x * freq + phase) * amp - bn * 4 * intensity
      }
      for (let s = 0; s < segs; s++) {
        const x0 = (s / segs) * width
        const x1 = ((s + 1) / segs) * width
        const bi = Math.min(barCount - 1, Math.max(0, Math.floor(x0 / (BAR_W + GAP))))
        const bn = norms[bi]
        const wc = darken(waveCol, bn * 0.5)
        ctx.strokeStyle = rgba(wc, (isDark ? 0.5 : 0.6) + 0.35 * intensity)
        ctx.beginPath()
        ctx.moveTo(x0, yAt(x0))
        ctx.lineTo(x1, yAt(x1))
        ctx.stroke()
      }

      if (moving()) {
        rafRef.current = requestAnimationFrame(draw)
      } else {
        rafRef.current = 0
        tPrevRef.current = 0
      }
    }

    function wake() {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(draw)
    }
    wakeRef.current = wake

    const io = new IntersectionObserver(([entry]) => {
      onScreenRef.current = entry?.isIntersecting ?? true
      wake()
    })
    io.observe(canvas)
    document.addEventListener("visibilitychange", wake)

    wake()
    return () => {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
      wakeRef.current = () => {}
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", wake)
    }
  }, [])

  return <canvas ref={canvasRef} className="w-full block h-[110px]" aria-hidden="true" />
}
