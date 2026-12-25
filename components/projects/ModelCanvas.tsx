"use client"

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useThree, type RootState } from "@react-three/fiber"
import { OrbitControls, useGLTF } from "@react-three/drei"
import * as THREE from "three"

const FIT = 7.391

const DIM_COLOUR = "#e6d200"

function dimension(length: number, label: string): THREE.Group {
  const g = new THREE.Group()
  const half = length / 2
  const head = Math.min(0.22, length / 8)
  const points = [
    [-half, 0, 0], [half, 0, 0],
    [-half, 0, 0], [-half + head, 0, head / 2], [-half, 0, 0], [-half + head, 0, -head / 2],
    [half, 0, 0], [half - head, 0, head / 2], [half, 0, 0], [half - head, 0, -head / 2],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z))
  const line = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: DIM_COLOUR }))
  g.add(line)

  const canvas = document.createElement("canvas")
  canvas.width = 768
  canvas.height = 128
  const ctx = canvas.getContext("2d")
  if (ctx) {
    ctx.font = "600 60px ui-monospace, SFMono-Regular, Menlo, monospace"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillStyle = DIM_COLOUR
    ctx.fillText(label, 384, 64)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const text = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.4),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
  )
  text.rotation.x = -Math.PI / 2
  text.position.z = 0.32
  g.add(text)
  g.traverse((o) => { o.userData.dimension = true })
  return g
}

function Model({ src, wireframe, dimensions, onReady }: { src: string; wireframe: boolean; dimensions: boolean; onReady: (size: string | null) => void }) {
  const { scene } = useGLTF(src, false, true)
  const invalidate = useThree((state: RootState) => state.invalidate)

  const { fitted, size } = useMemo(() => {
    const copy = scene.clone(true)
    copy.updateMatrixWorld(true)
    let box = new THREE.Box3().setFromObject(copy)
    let dims = box.getSize(new THREE.Vector3())

    let outline = false
    if (dimensions) {
      let best = 0
      copy.traverse((child) => {
        const mesh = child as THREE.Mesh
        if (!mesh.isMesh) return
        const b = new THREE.Box3().setFromObject(mesh)
        const d = b.getSize(new THREE.Vector3())
        const area = d.x * d.z
        if (d.y < Math.max(d.x, d.z) * 0.05 && area > best) { best = area; box = b; dims = d; outline = true }
      })
    }

    const centre = box.getCenter(new THREE.Vector3())
    copy.position.sub(centre)
    const long = Math.max(dims.x, dims.z)
    const short = Math.min(dims.x, dims.z)
    const ROOM = 1.2
    const whole = Math.min(FIT / Math.max(dims.x, dims.y, dims.z, 1e-6), 5.6 / (short + 0.7 * dims.y || 1e-6))
    const scale = outline ? Math.min((FIT * 0.9) / long, (6.4 - ROOM) / short) : whole
    const model = new THREE.Group()
    model.add(copy)
    model.scale.setScalar(scale)
    const turned = dims.z > dims.x
    if (turned) model.rotation.y = Math.PI / 2
    const group = new THREE.Group()
    group.add(model)
    let size: string | null = null

    const [across, deep] = turned ? [dims.z, dims.x] : [dims.x, dims.z]
    const mm = across * 1000
    if (outline && mm >= 5 && mm <= 1000) {
      const label = (m: number) => `${Math.round((m * 1000) / 0.0254)}th, ${(m * 1000).toFixed(2)}mm`
      const gap = 0.55
      size = `${(across * 1000).toFixed(2)} mm by ${(deep * 1000).toFixed(2)} mm`
      const w = dimension(across * scale, label(across))
      w.position.set(0, 0, (deep * scale) / 2 + gap)
      const d = dimension(deep * scale, label(deep))
      d.rotation.y = -Math.PI / 2
      d.position.set((-across * scale) / 2 - gap, 0, 0)
      group.add(w, d)
      group.position.set(ROOM / 2, 0, -ROOM / 2)
    }
    return { fitted: group, size }
  }, [scene, dimensions])

  useEffect(() => {
    fitted.traverse((child) => {
      if ((child as THREE.Mesh).isMesh && !child.userData.dimension) {
        const mesh = child as THREE.Mesh
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
        mats.forEach((m) => { ;(m as THREE.MeshStandardMaterial).wireframe = wireframe })
      }
    })
    invalidate()
  }, [fitted, wireframe, invalidate])

  useEffect(() => { onReady(size) }, [fitted, size, onReady])

  return <primitive object={fitted} />
}

type CamPos = [number, number, number]
const START: CamPos = [0, 8, 0.01]

type Step = { turn?: number; tilt?: number; zoom?: number }

function CameraView({ pos, trigger, src, step, stepTrigger }: { pos: CamPos; trigger: number; src: string; step: Step; stepTrigger: number }) {
  const { camera, controls, invalidate } = useThree()
  const move = useCallback((to: CamPos) => {
    camera.position.set(...to)
    camera.lookAt(0, 0, 0)
    const c = controls as unknown as { target?: THREE.Vector3; update?: () => void } | null
    if (c?.target) { c.target.set(0, 0, 0); c.update?.() }
    invalidate()
  }, [camera, controls, invalidate])
  useEffect(() => { move(START) }, [src, move])
  useEffect(() => {
    if (trigger === 0) return
    move(pos)
  }, [trigger, pos, move])
  useEffect(() => {
    if (stepTrigger === 0) return
    const s = new THREE.Spherical().setFromVector3(camera.position)
    s.theta += step.turn ?? 0
    s.phi = Math.min(Math.PI - 0.05, Math.max(0.05, s.phi + (step.tilt ?? 0)))
    s.radius = Math.min(30, Math.max(0.5, s.radius * (step.zoom ?? 1)))
    const to = new THREE.Vector3().setFromSpherical(s)
    move([to.x, to.y, to.z])
  }, [stepTrigger, step, camera, move])
  return null
}

const VIEW_PRESETS: { label: string; pos: CamPos }[] = [
  { label: "Front",  pos: [0,   0.5,  6] },
  { label: "Back",   pos: [0,   0.5, -6] },
  { label: "Top",    pos: [0,   8,    0.01] },
  { label: "Bottom", pos: [0,  -8,    0.01] },
  { label: "Left",   pos: [-6,  0.5,  0] },
  { label: "Right",  pos: [6,   0.5,  0] },
]

const MOVES: { label: string; step: Step }[] = [
  { label: "Turn left",  step: { turn: -Math.PI / 6 } },
  { label: "Turn right", step: { turn: Math.PI / 6 } },
  { label: "Zoom in",    step: { zoom: 0.8 } },
  { label: "Zoom out",   step: { zoom: 1.25 } },
]

const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function Toggle({ on, onPress, children }: { on: boolean; onPress: () => void; children: string }) {
  return (
    <button type="button" aria-pressed={on} className={BUTTON} onClick={onPress}>
      <span aria-hidden="true" className={`h-3 w-3 rounded-sm border-2 border-current ${on ? "bg-current" : ""}`} />
      {children}
    </button>
  )
}

export default function ModelCanvas({ src, name, dimensions = false }: { src: string; name: string; dimensions?: boolean }) {
  const [wireframe, setWireframe] = useState(false)
  const [autoRotate, setAutoRotate] = useState(false)
  const [showGrid, setShowGrid] = useState(false)
  const [camView, setCamView] = useState<{ pos: CamPos; trigger: number }>({ pos: START, trigger: 0 })
  const goTo = (pos: CamPos) => setCamView((v) => ({ pos, trigger: v.trigger + 1 }))
  const [nudge, setNudge] = useState<{ step: Step; trigger: number }>({ step: {}, trigger: 0 })
  const stepBy = (step: Step) => setNudge((n) => ({ step, trigger: n.trigger + 1 }))

  const [ready, setReady] = useState<{ src: string; size: string | null } | null>(null)
  const loaded = ready?.src === src
  const onReady = useCallback((size: string | null) => setReady({ src, size }), [src])

  const frameRef = useRef<HTMLDivElement>(null)
  const [onScreen, setOnScreen] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)
  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry?.isIntersecting ?? false))
    io.observe(el)
    const onVisibility = () => setTabVisible(!document.hidden)
    onVisibility()
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])
  const frameloop = autoRotate && onScreen && tabVisible ? "always" : "demand"

  const [more, setMore] = useState(false)

  return (
    <div className="space-y-3 select-none">
      <div ref={frameRef} className="relative w-full aspect-video rounded-lg bg-zinc-800 overflow-hidden cursor-grab active:cursor-grabbing [&_*]:touch-pan-y!">
        <Canvas frameloop={frameloop} camera={{ position: START, fov: 45, near: 0.3, far: 80 }} gl={{ antialias: true }} role="img" aria-label={`3D model of the ${name}`}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[8, 8, 4]}   intensity={1.4} castShadow />
          <directionalLight position={[-4, -4, -4]} intensity={0.3} />
          <pointLight        position={[0, 6, 0]}   intensity={0.6} />
          {showGrid && <gridHelper args={[20, 20, "#888", "#555"]} />}
          <Suspense fallback={null}>
            <Model src={src} wireframe={wireframe} dimensions={dimensions} onReady={onReady} />
          </Suspense>
          <OrbitControls makeDefault enablePan={false} minDistance={0.5} maxDistance={30} autoRotate={autoRotate} autoRotateSpeed={0.6} />
          <CameraView pos={camView.pos} trigger={camView.trigger} src={src} step={nudge.step} stepTrigger={nudge.trigger} />
        </Canvas>
        {!loaded && <p role="status" className="absolute inset-0 flex items-center justify-center text-sm text-white">Loading the 3D model.</p>}
      </div>
      {loaded && ready?.size && <p className="sr-only">Board size: {ready.size}.</p>}

      <div className="flex flex-wrap items-center gap-2">
        {MOVES.map(({ label, step }) => (
          <button key={label} type="button" className={BUTTON} onClick={() => stepBy(step)}>{label}</button>
        ))}
        <button type="button" className={BUTTON} onClick={() => goTo(START)}>Reset</button>
        <button type="button" aria-expanded={more} className={BUTTON} onClick={() => setMore((v) => !v)}>
          {more ? "Fewer views" : "More views"}
        </button>
      </div>
      {more && (
        <div className="space-y-2">
          <div role="group" aria-label="See it from" className="flex flex-wrap gap-2">
            {VIEW_PRESETS.map(({ label, pos }) => (
              <button key={label} type="button" className={BUTTON} onClick={() => goTo(pos)}>{label}</button>
            ))}
            <button type="button" className={BUTTON} onClick={() => stepBy({ tilt: -Math.PI / 12 })}>Tilt up</button>
            <button type="button" className={BUTTON} onClick={() => stepBy({ tilt: Math.PI / 12 })}>Tilt down</button>
          </div>
          <div role="group" aria-label="Show" className="flex flex-wrap gap-2">
            <Toggle on={autoRotate} onPress={() => setAutoRotate((v) => !v)}>Turn slowly</Toggle>
            <Toggle on={wireframe} onPress={() => setWireframe((v) => !v)}>Wireframe</Toggle>
            <Toggle on={showGrid} onPress={() => setShowGrid((v) => !v)}>Grid</Toggle>
          </div>
        </div>
      )}
      <p className="text-sm text-muted-foreground">Drag to turn it. Scroll or pinch to zoom.</p>
    </div>
  )
}
