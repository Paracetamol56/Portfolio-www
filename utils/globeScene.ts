import coastlines from '~/assets/3d/coastlines.json'
import { ACCENT_COLORS, PALETTE, cameraAxes, createLensRenderer, dot, normalize, type Vec3 } from '~/utils/lensRenderer'

export type Coordinates = [number, number]

export interface GlobeRoute {
  start: Coordinates
  end: Coordinates
}

export interface GlobeSceneState {
  time: number
  view: Coordinates
  active: number
  hovered: number | null
}

const CAMERA_DISTANCE = 2.6
const GLOBE_SIZE = 0.42
const GRID_STEP = 15
const ROUTE_STEPS = 40
const PARTICLE_COUNT = 90

function onGlobe([latitude, longitude]: Coordinates, radius = 1): Vec3 {
  const [lat, lng] = [latitude * Math.PI / 180, longitude * Math.PI / 180]
  return [Math.cos(lat) * Math.cos(lng) * radius, Math.cos(lat) * Math.sin(lng) * radius, Math.sin(lat) * radius]
}

function toSegments(points: Vec3[]) {
  return points.slice(1).flatMap((point, i) => [...points[i]!, ...point])
}

function gridSegments() {
  const range = (from: number, to: number, step: number) =>
    Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step)
  const meridians = range(-180, 165, GRID_STEP).map(lng => range(-75, 75, 5).map(lat => onGlobe([lat, lng])))
  const parallels = range(-75, 75, GRID_STEP).map(lat => range(-180, 180, 5).map(lng => onGlobe([lat, lng])))
  return [...meridians, ...parallels].flatMap(toSegments)
}

// Natural Earth (public domain), flat [lng, lat, ...] lists in tenths of a degree
function coastSegments() {
  return (coastlines as number[][]).flatMap((line) => {
    const points: Vec3[] = []
    for (let i = 0; i < line.length; i += 2) points.push(onGlobe([line[i + 1]! / 10, line[i]! / 10]))
    return toSegments(points)
  })
}

function routePoints({ start, end }: GlobeRoute) {
  const [a, b] = [onGlobe(start), onGlobe(end)]
  const angle = Math.acos(Math.min(Math.max(dot(a, b), -1), 1))
  return Array.from({ length: ROUTE_STEPS + 1 }, (_, i) => {
    const t = i / ROUTE_STEPS
    const ground = normalize([0, 1, 2].map(k => a[k]! * Math.sin((1 - t) * angle) + b[k]! * Math.sin(t * angle)) as Vec3)
    const altitude = 1 + Math.sin(t * Math.PI) * angle * 0.14
    return ground.map(c => c * altitude) as Vec3
  })
}

export function createGlobeScene(canvas: HTMLCanvasElement, routes: GlobeRoute[]) {
  const renderer = createLensRenderer(canvas)
  if (!renderer) return null

  const grid = renderer.createLines(gridSegments())
  const coasts = renderer.createLines(coastSegments())
  const paths = routes.map(routePoints)
  const routeLines = paths.map(points => renderer.createLines(toSegments(points)))
  const routeDots = routes.map(({ end }) =>
    renderer.createDots([{ center: onGlobe(end, 1.002), color: PALETTE.sky, seed: 0 }]))
  const dust = renderer.createDots(Array.from({ length: PARTICLE_COUNT }, () => {
    const direction = normalize([Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5])
    const radius = 1.15 + Math.random() * 1.3
    return {
      center: direction.map(c => c * radius) as Vec3,
      color: ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)]!,
      seed: Math.random(),
    }
  }))

  let eye: Vec3 = [CAMERA_DISTANCE, 0, 0]
  const focalLength = () =>
    GLOBE_SIZE * Math.min(canvas.width, canvas.height) * Math.sqrt(CAMERA_DISTANCE ** 2 - 1)

  return {
    resize: renderer.resize,
    destroy: renderer.destroy,

    render({ time, view, active, hovered }: GlobeSceneState) {
      eye = onGlobe(view, CAMERA_DISTANCE)
      const { right } = cameraAxes(eye)
      const { sky, blue, purple, pink } = PALETTE
      const isHighlighted = (index: number) => index === active || index === hovered

      renderer.begin({ eye, focal: focalLength(), focus: CAMERA_DISTANCE - 0.94, aperture: 0.06, fade: 0.75 })
      renderer.drawLines(grid, { thickness: 0.002, colors: [blue, purple], colorAxis: right, intensity: 0.28 })
      renderer.drawLines(coasts, { thickness: 0.0034, colors: [blue, pink], colorAxis: right })
      routeLines.forEach((mesh, i) => renderer.drawLines(mesh, {
        thickness: isHighlighted(i) ? 0.008 : 0.0035,
        colors: [sky, sky],
        colorAxis: right,
        intensity: isHighlighted(i) ? 1.3 : 0.6,
      }))
      routeDots.forEach((mesh, i) => renderer.drawDots(mesh, { size: [isHighlighted(i) ? 0.018 : 0.009, 0] }))
      renderer.drawDots(dust, { size: [0.0016, 0.0022], time, drift: 0.08 })
      renderer.end()
    },

    pick(x: number, y: number) {
      const { right, up, forward } = cameraAxes(eye)
      const ratio = canvas.width / canvas.offsetWidth
      const focal = focalLength() / ratio
      const distanceTo = (point: Vec3) => {
        if (dot(point, eye) < 1) return Infinity
        const ray = point.map((c, i) => c - eye[i]!) as Vec3
        const depth = dot(ray, forward)
        return Math.hypot(
          canvas.offsetWidth / 2 + dot(ray, right) / depth * focal - x,
          canvas.offsetHeight / 2 - dot(ray, up) / depth * focal - y,
        )
      }
      const closest = (distances: number[], limit: number) => {
        const distance = Math.min(...distances)
        return distance < limit ? distances.indexOf(distance) : null
      }
      return closest(paths.map(points => distanceTo(points.at(-1)!)), 14)
        ?? closest(paths.map(points => Math.min(...points.slice(4).map(distanceTo))), 8)
    },
  }
}
