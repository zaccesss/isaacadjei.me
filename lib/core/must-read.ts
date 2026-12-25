type ReadResult = { data?: unknown; error: { message?: string | null; code?: string | null } | null }

export function mustRead(name: string, ...results: ReadResult[]): void {
  for (const { error } of results) {
    if (!error) continue
    const reason = error.message?.trim() || error.code?.trim() || "no reason given"
    throw new Error(`The ${name} could not be read: ${reason}`)
  }
}

export function partOf<T>(read: Promise<T>): Promise<T | null> {
  return read.catch((error: unknown) => {
    if (typeof (error as { digest?: unknown } | null)?.digest === "string") throw error
    console.error(error)
    return null
  })
}
