import { MAX_FRAME_DELTA_MS } from '@/constants/race'
import { onUnmounted } from 'vue'

export const useRaceLoop = (onFrame: (deltaMs: number) => void) => {
  let frameId: number | null = null
  let lastTime: number | null = null

  const loop = (now: number) => {
    if (lastTime !== null) {
      onFrame(Math.min(now - lastTime, MAX_FRAME_DELTA_MS))
    }

    lastTime = now
    frameId = requestAnimationFrame(loop)
  }

  const start = () => {
    if (frameId !== null) return
    lastTime = null
    frameId = requestAnimationFrame(loop)
  }

  const stop = () => {
    if (frameId !== null) cancelAnimationFrame(frameId)
    frameId = null
    lastTime = null
  }

  onUnmounted(stop)
  return { start, stop }
}
