"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function ScrollBox({ label, startAtEnd = false, className = "", children }: {
  label: string
  startAtEnd?: boolean
  className?: string
  children: ReactNode
}) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (startAtEnd && box.current) box.current.scrollLeft = box.current.scrollWidth
  }, [startAtEnd])
  return (
    <div ref={box} role="region" aria-label={label} tabIndex={0} className={`relative overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring ${className}`}>
      {children}
    </div>
  )
}
