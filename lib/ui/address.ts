export function keepInAddress(choices: Record<string, string | null>) {
  const url = new URL(window.location.href)
  for (const [name, value] of Object.entries(choices)) {
    if (value === null) url.searchParams.delete(name)
    else url.searchParams.set(name, value)
  }
  window.history.replaceState(null, "", url)
}

export function fragmentId(hash: string): string {
  try {
    return decodeURIComponent(hash.slice(1))
  } catch {
    return ""
  }
}
