import shape from '~/assets/3d/header-shape.json'
import { ACCENT_COLORS, PALETTE, cameraAxes, createLensRenderer, normalize, type Vec3 } from '~/utils/lensRenderer'

export interface HeaderSceneState {
  time: number
  scroll: number
  pointer: [number, number]
}

const CAMERA_DIRECTION = normalize([1.996, -1.097, 2.446])
const CAMERA_DISTANCE = 2.75
const LENS = 27 / 36
const PARTICLE_COUNT = 160

function fromInitialView(x: number, y: number, depth: number): Vec3 {
  const eye = CAMERA_DIRECTION.map(c => c * CAMERA_DISTANCE) as Vec3
  const { right, up, forward } = cameraAxes(eye)
  return [0, 1, 2].map(i => eye[i]! + right[i]! * x + up[i]! * y + forward[i]! * depth) as Vec3
}

function icosphereSegments() {
  const t = (1 + Math.sqrt(5)) / 2
  const corners = ([
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t],
    [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ] as Vec3[]).map(normalize)
  const isNeighbour = (a: Vec3, b: Vec3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1.1
  const middle = (a: Vec3, b: Vec3) => normalize([a[0] + b[0], a[1] + b[1], a[2] + b[2]])

  const segments: number[] = []
  corners.forEach((a, i) => corners.forEach((b, j) => {
    if (j <= i || !isNeighbour(a, b)) return
    segments.push(...a, ...middle(a, b), ...middle(a, b), ...b)
    corners.forEach((c, k) => {
      if (k <= j || !isNeighbour(a, c) || !isNeighbour(b, c)) return
      const [ab, bc, ca] = [middle(a, b), middle(b, c), middle(c, a)]
      segments.push(...ab, ...bc, ...bc, ...ca, ...ca, ...ab)
    })
  }))
  return segments
}

function shapeSegments() {
  return shape.edges.flatMap(i => shape.vertices.slice(i * 3, i * 3 + 3))
}

export function createHeaderScene(canvas: HTMLCanvasElement) {
  const renderer = createLensRenderer(canvas)
  if (!renderer) return null

  const shapeLines = renderer.createLines(shapeSegments())
  const sphereLines = renderer.createLines(icosphereSegments())
  const dust = renderer.createDots(Array.from({ length: PARTICLE_COUNT }, () => {
    const depth = 0.8 + Math.random() * 4.7
    return {
      center: fromInitialView((Math.random() - 0.5) * depth * 1.9, (Math.random() - 0.5) * depth * 1.5, depth),
      color: ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)]!,
      seed: Math.random(),
    }
  }))
  const leftSphere = fromInitialView(-1.28, 0.64, 2.5)

  return {
    resize: renderer.resize,
    destroy: renderer.destroy,

    render({ time, scroll, pointer }: HeaderSceneState) {
      const { width, height } = canvas
      const focal = LENS * Math.max(width, height * 0.75)
      const rightSphereDepth = 2.95
      const frameEdge = width / 2 / focal * rightSphereDepth
      const rightSphere = fromInitialView(Math.min(1.82, frameEdge + 0.25), -0.33, rightSphereDepth)

      const yaw = Math.atan2(CAMERA_DIRECTION[1], CAMERA_DIRECTION[0]) + scroll * 0.9 + pointer[0] * 0.06
      const pitch = Math.asin(CAMERA_DIRECTION[2]) - scroll * 0.35 + pointer[1] * 0.05
      const distance = CAMERA_DISTANCE - scroll * 0.55
      const eye: Vec3 = [
        Math.cos(pitch) * Math.cos(yaw) * distance,
        Math.cos(pitch) * Math.sin(yaw) * distance,
        Math.sin(pitch) * distance,
      ]
      const style = { thickness: 0.0026, colorAxis: [-0.6, 0, 1] as Vec3 }
      const { blue, purple, pink } = PALETTE

      renderer.begin({ eye, focal, focus: 1.7 + scroll * 1.1, aperture: 0.085, fade: 0.28 })
      renderer.drawLines(shapeLines, {
        ...style,
        colors: [purple, pink],
        angles: [time * 0.035 + scroll * 0.5, Math.sin(time * 0.11) * 0.05],
      })
      renderer.drawLines(sphereLines, {
        ...style,
        colors: [blue, purple],
        angles: [time * -0.06 - scroll * 1.2, 0.4 + time * 0.03],
        position: leftSphere,
        scale: 0.46,
      })
      renderer.drawLines(sphereLines, {
        ...style,
        colors: [purple, pink],
        angles: [time * 0.05 + scroll * 1.4, 1.1 - time * 0.025],
        position: rightSphere,
        scale: 0.53,
      })
      renderer.drawDots(dust, { size: [0.0016, 0.0022], time, drift: 0.12 })
      renderer.end()
    },
  }
}
