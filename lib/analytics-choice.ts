const KEY = "noGoogleAnalytics"
const CHANGED = "google-analytics-choice"

export function isOptedOut(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "1"
  } catch {
    return false
  }
}

export function watchOptOut(changed: () => void): () => void {
  window.addEventListener(CHANGED, changed)
  window.addEventListener("storage", changed)
  return () => {
    window.removeEventListener(CHANGED, changed)
    window.removeEventListener("storage", changed)
  }
}

export const googleCookies = (header: string) => header.split(";").map((c) => c.split("=")[0].trim()).filter((name) => /^_ga(_|$)/.test(name))

export function setOptOut(out: boolean): boolean {
  let kept = true
  try {
    if (out) window.localStorage.setItem(KEY, "1")
    else window.localStorage.removeItem(KEY)
  } catch {
    kept = false
  }
  if (out && kept) {
    const host = window.location.hostname.replace(/^www\./, "")
    for (const name of googleCookies(document.cookie)) {
      document.cookie = `${name}=; path=/; max-age=0`
      document.cookie = `${name}=; path=/; domain=.${host}; max-age=0`
    }
  }
  window.dispatchEvent(new Event(CHANGED))
  return kept
}
