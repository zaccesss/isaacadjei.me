const TABLE_LETTERS = 14
const LETTERS = 16
const SMALLEST = 13

export function diagramMinWidth(svg: string, code: string): number {
  const width = Number(/viewBox="\S+ \S+ ([\d.]+) /.exec(svg)?.[1])
  if (!width) return 0
  return Math.ceil((width * SMALLEST) / (/^\s*erDiagram/m.test(code) ? TABLE_LETTERS : LETTERS))
}

export function runsDown(code: string): string | undefined {
  const down = code.replace(/^(\s*(?:flowchart|graph)\s+)(?:LR|RL)\b/m, "$1TB")
  return down === code ? undefined : down
}

export interface Shape {
  left: number
  right: number
  top: number
  bottom: number
}

const MARGIN = 8

export function diagramStart(boxes: Shape[], frames: Shape[], labels: Shape[], view: number): number {
  if (boxes.length === 0) return 0
  const highest = boxes.reduce((a, b) => (b.top < a.top ? b : a))
  const row = boxes.filter((b) => b.top < highest.bottom)
  const left = Math.min(...row.map((b) => b.left))
  const right = Math.max(...row.map((b) => b.right))
  const cutBy = (edge: number, shapes: Shape[]) => shapes.filter((s) => s.left < edge && s.right > edge)
  const before = (edge: number, shapes: Shape[]) => Math.max(0, Math.min(edge, ...cutBy(edge, shapes).map((s) => s.left - MARGIN)))
  const start = before(left - Math.max(MARGIN, (view - (right - left)) / 2), frames)
  const whole = before(start, labels)
  const losesRow = right <= start + view && right > whole + view
  return losesRow || cutBy(whole, boxes).length > cutBy(start, boxes).length ? start : whole
}
