import { useCallback, useEffect, useRef, useState } from 'react'
import { WebGLRenderer } from 'three'
import { STLLoader } from 'three/addons/loaders/STLLoader.js'
import type { BufferGeometry } from 'three'

// Keep the existing layout while mounting GPU resources only near the viewport.
export function useModelViewport() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [nearby, setNearby] = useState(false)
  const [failed, setFailed] = useState(false)
  const fail = useCallback(() => setFailed(true), [])

  useEffect(() => {
    const container = containerRef.current
    if (!container || failed) return
    const observer = new IntersectionObserver(
      ([entry]) => setNearby(entry.isIntersecting),
      { rootMargin: '240px 0px' },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [failed])

  const active = nearby && !failed
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.addEventListener('webglcontextlost', fail)
    return () => canvas.removeEventListener('webglcontextlost', fail)
  }, [active, fail])

  return { containerRef, canvasRef, active, failed, fail }
}

export function createRenderer(canvas: HTMLCanvasElement) {
  const mobile = window.matchMedia('(pointer: coarse), (max-width: 767px)').matches
  try {
    const context = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
      powerPreference: mobile ? 'default' : 'high-performance',
    })
    if (!context) return null
    const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 2))
    return renderer
  } catch {
    // Some mobile browsers expose WebGL but refuse to allocate a context.
    return null
  }
}

// A fast scroll can leave the section before a large CAD file finishes.
// Cancel the transfer before the loader allocates vertex buffers.
export function loadStl(
  url: string,
  onLoad: (geometry: BufferGeometry) => void,
  onError: () => void,
) {
  const controller = new AbortController()
  const { signal } = controller
  fetch(url, { signal })
    .then((response) => {
      if (!response.ok) throw new Error('Model unavailable')
      return response.arrayBuffer()
    })
    .then((data) => {
      if (!signal.aborted) onLoad(new STLLoader().parse(data))
    })
    .catch(() => {
      if (!signal.aborted) onError()
    })
  return () => controller.abort()
}
