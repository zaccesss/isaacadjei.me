const LETTER = 0.6

let context: CanvasRenderingContext2D | null | undefined

export const pageFont = () => (typeof document === "undefined" ? "sans-serif" : getComputedStyle(document.body).fontFamily)

export function textWidth(text: string, { size = 13, weight = 400 }: { size?: number; weight?: number } = {}): number {
  if (context === undefined) context = typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d")
  if (!context) return text.length * size * LETTER
  context.font = `${weight} ${size}px ${pageFont()}`
  return context.measureText(text).width
}
