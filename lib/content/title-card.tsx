import { ImageResponse } from "next/og"
import sharp from "sharp"
import { shareDescription } from "@/lib/content/share-image"

const printable = (text: string, max: number) => text.replace(/[^\x20-\x7E]/g, "").slice(0, max)

export const TITLE_CARD_SIZE = { width: 1200, height: 630 }

export const CARD_COLOURS = {
  background: "#0a0a0a",
  glow: "#1a1a2e",
  title: "#ffffff",
  description: "#c8c8c8",
  footer: "#b0b0b0",
} as const

export const CARD_BACKGROUND = {
  backgroundColor: CARD_COLOURS.background,
  backgroundImage: `radial-gradient(circle at 50% 50%, ${CARD_COLOURS.glow} 0%, ${CARD_COLOURS.background} 100%)`,
}

export const SITE_CARD_TITLE = "Isaac Adjei"
export const SITE_CARD_DESCRIPTION = "Electronic Engineering and Computer Science student building circuit boards, firmware, software and AI/ML."

export async function opaquePng(drawn: Response): Promise<Response> {
  const input = Buffer.from(await drawn.arrayBuffer())
  const png = await sharp(input).flatten({ background: CARD_COLOURS.background }).png({ compressionLevel: 9 }).toBuffer()
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } })
}

export async function titleCard(title: string, description: string): Promise<Response> {
  const drawn = new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          ...CARD_BACKGROUND,
          padding: "40px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: "40px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "#121212",
              border: "1px solid rgba(250, 250, 250, 0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-end", fontSize: "38px", fontWeight: 800, letterSpacing: "-3px", color: "#FAFAFA" }}>
              ia
              <span style={{ color: "#5778DB" }}>.</span>
            </div>
          </div>
          <div style={{ fontSize: "28px", fontWeight: "600", color: CARD_COLOURS.title, letterSpacing: "-0.5px" }}>isaacadjei.me</div>
        </div>

        <div style={{ fontSize: "64px", fontWeight: "700", color: CARD_COLOURS.title, textAlign: "center", lineHeight: "1.1", marginBottom: "20px", maxWidth: "900px" }}>
          {printable(title, 100)}
        </div>

        <div style={{ fontSize: "32px", color: CARD_COLOURS.description, textAlign: "center", maxWidth: "800px", lineHeight: "1.4" }}>
          {printable(shareDescription(description, 160), 200)}
        </div>

        <div style={{ position: "absolute", bottom: "40px", display: "flex", alignItems: "center", gap: "20px", fontSize: "20px", color: CARD_COLOURS.footer }}>
          <span>Electronic Engineering and Computer Science at Aston University</span>
        </div>
      </div>
    ),
    TITLE_CARD_SIZE,
  )
  return opaquePng(drawn)
}
