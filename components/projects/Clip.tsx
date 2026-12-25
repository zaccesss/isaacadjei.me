"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import { flushSync } from "react-dom"
import { Play } from "lucide-react"
import { mediaSrc } from "@/lib/content/media"

const noSubscribe = () => () => {}

interface Props {
  src: string
  poster?: string
  alt: string
  caption?: string
  captions?: string
}

export default function Clip({ src, poster, alt, caption, captions }: Props) {
  const video = useRef<HTMLVideoElement>(null)
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false)
  const [started, setStarted] = useState(false)

  const start = () => {
    flushSync(() => setStarted(true))
    video.current?.focus()
    video.current?.play().catch(() => {})
  }

  const waiting = ready && !started
  return (
    <figure className="space-y-3">
      <div className="relative overflow-hidden rounded-lg border border-border">
        <video
          ref={video}
          controls={!waiting}
          playsInline
          preload={poster ? "none" : "metadata"}
          poster={poster ? mediaSrc(poster) : undefined}
          aria-label={alt}
          className={`w-full ${poster ? "aspect-[auto_16/10]" : "aspect-video bg-black"}`}
        >
          <source src={mediaSrc(src)} type="video/mp4" />
          {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        </video>
        {waiting && (
          <button
            type="button"
            onClick={start}
            aria-label={`Play: ${caption ?? alt}`}
            className="group absolute inset-0 flex cursor-pointer items-center justify-center rounded-lg focus-visible:outline-none print:hidden"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-foreground bg-background text-foreground shadow-lg group-hover:bg-foreground group-hover:text-background group-focus-visible:ring-4 group-focus-visible:ring-ring group-focus-visible:ring-offset-2">
              <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      {caption && <figcaption className="text-sm text-foreground/80">{caption}</figcaption>}
    </figure>
  )
}
