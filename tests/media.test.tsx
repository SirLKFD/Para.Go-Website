// @vitest-environment jsdom
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import PhoneModel3D from '../src/components/PhoneModel3D'
import KickstarterVideo from '../src/components/KickstarterVideo'
import { loadStl } from '../src/components/useModelViewport'

function mockViewport() {
  const listeners = new Map<Element, (visible: boolean) => void>()
  class Observer {
    private target?: Element
    constructor(
      private callback: (entries: Partial<IntersectionObserverEntry>[]) => void,
    ) {}
    observe(target: Element) {
      this.target = target
      listeners.set(target, (isIntersecting) =>
        this.callback([{ target, isIntersecting }]),
      )
    }
    disconnect() {
      if (this.target) listeners.delete(this.target)
    }
  }
  vi.stubGlobal('IntersectionObserver', Observer)
  return (target: Element, visible: boolean) => {
    const notify = listeners.get(target)
    if (!notify) throw Error('Expected a visibility observer')
    act(() => notify(visible))
  }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('waits for the phone to approach the viewport and falls back without WebGL', () => {
  const intersect = mockViewport()
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  const context = vi
    .spyOn(HTMLCanvasElement.prototype, 'getContext')
    .mockReturnValue(null)
  const { container } = render(<PhoneModel3D textureUrl="/passenger.jpg" />)
  expect(context).not.toHaveBeenCalled()
  intersect(container.firstElementChild!, true)
  expect(context).toHaveBeenCalledOnce()
  expect(container.querySelector('canvas')).toBeNull()
  expect(screen.getByRole('img').getAttribute('src')).toBe('/passenger.jpg')
})

it('defers the video, autoplays muted in view and pauses offscreen', () => {
  const intersect = mockViewport()
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue()
  const pause = vi
    .spyOn(HTMLMediaElement.prototype, 'pause')
    .mockImplementation(() => {})
  const { container } = render(<KickstarterVideo />)
  const video = container.querySelector('video')!
  expect(video.preload).toBe('none')
  expect(play).not.toHaveBeenCalled()
  intersect(video, true)
  expect(play).toHaveBeenCalledOnce()
  expect(video.muted).toBe(true)
  vi.spyOn(video, 'paused', 'get').mockReturnValue(false)
  intersect(video, false)
  expect(pause).toHaveBeenCalledOnce()
})

it('cancels model downloads on exit without reporting a loading error', async () => {
  const request = vi
    .fn<typeof fetch>()
    .mockRejectedValue(new DOMException('Cancelled', 'AbortError'))
  vi.stubGlobal('fetch', request)
  const loaded = vi.fn()
  const failed = vi.fn()
  const cancel = loadStl('/model.stl', loaded, failed)
  const signal = request.mock.calls[0][1]?.signal
  expect(signal?.aborted).toBe(false)
  cancel()
  await new Promise((resolve) => setTimeout(resolve, 0))
  expect(signal?.aborted).toBe(true)
  expect(loaded).not.toHaveBeenCalled()
  expect(failed).not.toHaveBeenCalled()
})
