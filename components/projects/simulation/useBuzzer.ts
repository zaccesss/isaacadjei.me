"use client"

import { useCallback, useEffect, useRef, useState } from "react"

const PITCH_HZ = 2300
const LOUDNESS = 0.03

export function useBuzzer(sounding: boolean) {
  const [on, setOn] = useState(false)
  const audio = useRef<{ context: AudioContext; gain: GainNode } | null>(null)

  const toggle = useCallback(() => {
    if (!audio.current) {
      const context = new AudioContext()
      const gain = context.createGain()
      gain.gain.value = 0
      const tone = context.createOscillator()
      tone.type = "square"
      tone.frequency.value = PITCH_HZ
      tone.connect(gain).connect(context.destination)
      tone.start()
      audio.current = { context, gain }
    }
    void audio.current.context.resume()
    setOn((was) => !was)
  }, [])

  useEffect(() => {
    const a = audio.current
    a?.gain.gain.setTargetAtTime(on && sounding ? LOUDNESS : 0, a.context.currentTime, 0.004)
  }, [on, sounding])

  useEffect(
    () => () => {
      void audio.current?.context.close()
      audio.current = null
    },
    [],
  )

  return { on, toggle }
}
