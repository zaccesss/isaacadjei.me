import { readFile } from "node:fs/promises"
import { join } from "node:path"
import sharp from "sharp"
import { SITE_URL } from "@/lib/constants"

const WIDTH = 1200
const HEIGHT = 630
const MAX_BYTES = 300 * 1024

async function coverBytes(src: string): Promise<Buffer | null> {
  try {
    return await readFile(join(process.cwd(), "public", src))
  } catch {
    try {
      const res = await fetch(`${SITE_URL}${src}`)
      return res.ok ? Buffer.from(await res.arrayBuffer()) : null
    } catch {
      return null
    }
  }
}

export async function coverShareJpeg(src: string): Promise<Buffer | null> {
  const input = await coverBytes(src)
  if (!input) return null
  const frame = sharp(input).rotate().resize(WIDTH, HEIGHT, { fit: "cover", position: "top" }).flatten({ background: "#ffffff" })
  for (const quality of [84, 76, 68, 60]) {
    const out = await frame.clone().jpeg({ quality, mozjpeg: true }).toBuffer()
    if (out.length <= MAX_BYTES || quality === 60) return out
  }
  return null
}

export function jpegResponse(body: Buffer): Response {
  return new Response(new Uint8Array(body), { headers: { "Content-Type": "image/jpeg" } })
}
