"use client"
import { useEffect } from "react"
import { fragmentId } from "@/lib/ui/address"

const TAKES_OVER = ["touchstart", "wheel", "keydown", "pointerdown"] as const

export default function HashScroll() {
  useEffect(() => {
    let release = () => {}

    const hold = (arriving: boolean) => {
      release()
      const id = fragmentId(window.location.hash)
      if (!id) return
      const place = () => ({ scroll: window.scrollY, top: document.getElementById(id)?.getBoundingClientRect().top ?? 0 })
      let left = place()
      const jump = () => {
        document.getElementById(id)?.scrollIntoView({ block: "start" })
        left = place()
      }
      const follow = () => {
        const now = place()
        if (Math.abs(now.top - left.top) < 2) left = now
        // the page grew above the section, which is no longer where it was
        else if (Math.abs(now.scroll - left.scroll) < 2) jump()
        // the page was moved some other way, such as by its scrollbar
        else release()
      }
      const grows = new ResizeObserver(follow)
      grows.observe(document.body)
      const frame = requestAnimationFrame(jump)
      const timers = arriving ? [400, 1200, 2500].map((ms) => window.setTimeout(jump, ms)) : []
      const stop = () => release()
      TAKES_OVER.forEach((e) => window.addEventListener(e, stop, { passive: true }))
      release = () => {
        grows.disconnect()
        cancelAnimationFrame(frame)
        timers.forEach(clearTimeout)
        TAKES_OVER.forEach((e) => window.removeEventListener(e, stop))
      }
    }

    hold(true)
    const again = () => hold(false)
    window.addEventListener("hashchange", again)
    return () => {
      window.removeEventListener("hashchange", again)
      release()
    }
  }, [])
  return null
}
