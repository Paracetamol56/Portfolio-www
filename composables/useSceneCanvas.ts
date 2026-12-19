interface Scene {
  resize: (width: number, height: number, pixelRatio: number) => void
  destroy: () => void
}

interface SceneFrame {
  delta: number
  still: boolean
}

export function useSceneCanvas<T extends Scene>(
  canvas: Ref<HTMLCanvasElement | null>,
  create: (element: HTMLCanvasElement) => T | null,
  draw: (scene: T, frame: SceneFrame) => void,
) {
  let scene: T | null = null
  let request = 0
  let requestDraw = () => {}
  let stop = () => {}

  onMounted(() => {
    const element = canvas.value!
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = true
    let last = 0

    const onFrame = (now: number) => {
      request = 0
      if (!scene || !visible) return
      const still = reducedMotion.matches
      const delta = last ? Math.min((now - last) / 1000, 0.1) : 0
      last = now
      draw(scene, { delta, still })
      if (!still) requestDraw()
    }
    requestDraw = () => {
      if (!request && scene) request = requestAnimationFrame(onFrame)
    }

    const resize = () => {
      scene?.resize(element.offsetWidth, element.offsetHeight, Math.min(window.devicePixelRatio, 1.5))
      requestDraw()
    }
    const start = () => {
      scene = create(element)
      resize()
    }
    const onContextLost = (event: Event) => {
      event.preventDefault()
      scene = null
    }
    const onMotionChange = () => requestDraw()

    const resizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting
      last = 0
      if (visible) requestDraw()
    })

    start()
    resizeObserver.observe(element)
    visibilityObserver.observe(element)
    element.addEventListener('webglcontextlost', onContextLost)
    element.addEventListener('webglcontextrestored', start)
    reducedMotion.addEventListener('change', onMotionChange)

    stop = () => {
      cancelAnimationFrame(request)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      element.removeEventListener('webglcontextlost', onContextLost)
      element.removeEventListener('webglcontextrestored', start)
      reducedMotion.removeEventListener('change', onMotionChange)
      scene?.destroy()
      scene = null
    }
  })

  onBeforeUnmount(() => stop())

  return {
    scene: () => scene,
    requestDraw: () => requestDraw(),
  }
}
