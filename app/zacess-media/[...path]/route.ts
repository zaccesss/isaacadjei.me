import { readFile } from "node:fs/promises"
import { join, normalize, sep } from "node:path"
import { ZACESS_MEDIA_HOST } from "@/lib/content/zacess-media"

const ROOT = join(process.cwd(), ".zacess-media")
const TYPES: Record<string, string> = { json: "application/json; charset=utf-8", svg: "image/svg+xml", m4a: "audio/mp4" }

const missing = () => new Response("Not found", { status: 404 })
const answer = (body: BodyInit, ext: string) => new Response(body, { headers: { "Content-Type": TYPES[ext], "Cache-Control": "no-store" } })

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const dev = process.env.NODE_ENV === "development"
  if (!dev && process.env.ZACESS_MEDIA_LOCAL !== "1") return missing()
  const { path } = await params
  const ext = path.at(-1)?.split(".").pop() ?? ""
  const file = normalize(join(ROOT, ...path))
  if (!TYPES[ext] || !file.startsWith(ROOT + sep) || path.some((p) => p === ".." || p.includes("\0"))) return missing()
  try {
    return answer(await readFile(file), ext)
  } catch {
    if (!dev) return missing()
    const remote = await fetch(`${ZACESS_MEDIA_HOST}/${path.map(encodeURIComponent).join("/")}`).catch(() => null)
    return remote?.ok ? answer(await remote.arrayBuffer(), ext) : missing()
  }
}
