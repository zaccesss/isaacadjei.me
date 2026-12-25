"use client"

import { useCallback, useState } from "react"

export function useElementWidth<T extends HTMLElement>() {
  const [width, setWidth] = useState(0)
  const ref = useCallback((el: T | null) => {
    if (!el) return
    const seen = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    seen.observe(el)
    return () => seen.disconnect()
  }, [])
  return [ref, width] as const
}
