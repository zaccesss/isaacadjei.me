"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "@/components/shared/media/MediaImage"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

interface Props {
  images: string[]
  title: string
}

const ROUND =
  "absolute z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"

export default function ImageGallery({ images, title }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const close = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const open = lightboxIndex !== null

  const openLightbox = (index: number, from: HTMLElement) => {
    opener.current = from
    setLightboxIndex(index)
  }
  const closeLightbox = useCallback(() => {
    setLightboxIndex(null)
    opener.current?.focus()
  }, [])
  const step = useCallback((by: number) => setLightboxIndex((i) => (i === null ? i : (i + by + images.length) % images.length)), [images.length])

  useEffect(() => {
    if (!open) return
    close.current?.focus()
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowLeft") step(-1)
      if (e.key === "ArrowRight") step(1)
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [open, closeLightbox, step])

  if (images.length === 0) return null

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={(e) => openLightbox(i, e.currentTarget)}
            className="relative aspect-4/3 w-full overflow-hidden rounded-md border border-border bg-muted hover:border-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={`View ${title} image ${i + 1} of ${images.length}`}
          >
            <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 640px) 50vw, 33vw" />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} pictures`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={closeLightbox}
        >
          <button ref={close} type="button" onClick={closeLightbox} className={`${ROUND} right-4 top-4`} aria-label="Close">
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              className={`${ROUND} left-4 max-sm:bottom-4 max-sm:left-[calc(50%-6rem)]`}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-7 w-7" aria-hidden="true" />
            </button>
          )}

          <div className="relative max-h-[90vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[lightboxIndex]}
              alt={`${title}, image ${lightboxIndex + 1} of ${images.length}`}
              width={1200}
              height={800}
              sizes="(max-width: 768px) 100vw, 1200px"
              className="max-h-[90vh] w-full rounded-md object-contain max-sm:max-h-[calc(100dvh-10rem)]"
              priority
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              className={`${ROUND} right-4 max-sm:right-[calc(50%-6rem)] max-sm:bottom-4`}
              aria-label="Next image"
            >
              <ChevronRight className="h-7 w-7" aria-hidden="true" />
            </button>
          )}

          <p aria-live="polite" className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded bg-black/60 px-2 py-1 text-sm text-white max-sm:bottom-6">
            {lightboxIndex + 1} of {images.length}
          </p>
        </div>
      )}
    </>
  )
}
