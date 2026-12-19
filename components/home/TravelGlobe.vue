<script lang="ts" setup>
import { useSceneCanvas } from '~/composables/useSceneCanvas'
import { createGlobeScene, type Coordinates } from '~/utils/globeScene'

interface Travel {
  id: string
  title: string
  location: {
    start: string[]
    end: string[]
  }
}

const props = defineProps<{
  travels: Travel[]
  active: number
}>()

const emit = defineEmits<{
  select: [index: number]
}>()

const canvas = ref<HTMLCanvasElement | null>(null)
const hovered = ref<number | null>(null)
const dragging = ref(false)
const label = reactive({ x: 0, y: 0 })

const view: Coordinates = [20, 0]
const target: Coordinates = [20, 0]
let time = 0
let press: { x: number, y: number, view: Coordinates } | null = null

const routes = props.travels.map(({ location }) => ({
  start: location.start.map(Number) as Coordinates,
  end: location.end.map(Number) as Coordinates,
}))

const { scene, requestDraw } = useSceneCanvas(
  canvas,
  element => createGlobeScene(element, routes),
  (globe, { delta, still }) => {
    const ease = still ? 1 : 1 - Math.exp(-delta * 5)
    view[0] += (target[0] - view[0]) * ease
    view[1] += (target[1] - view[1]) * ease
    if (!still) time += delta
    globe.render({ time, view, active: props.active, hovered: hovered.value })
  },
)

watch([() => props.active, hovered], requestDraw)
watch(() => props.active, showTravel)

function showTravel(index: number) {
  const [latitude, longitude] = routes[index]!.end
  const turn = (longitude - view[1]) % 360
  target[0] = Math.max(latitude - 25, -85)
  target[1] = view[1] + (turn > 180 ? turn - 360 : turn < -180 ? turn + 360 : turn)
  requestDraw()
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  press = { x: event.clientX, y: event.clientY, view: [...target] }
}

function onPointerMove(event: PointerEvent) {
  if (!press) {
    if (event.pointerType === 'mouse') {
      hovered.value = scene()?.pick(event.offsetX, event.offsetY) ?? null
      label.x = event.offsetX
      label.y = event.offsetY
    }
    return
  }
  const [x, y] = [event.clientX - press.x, event.clientY - press.y]
  if (!dragging.value) {
    if (Math.hypot(x, y) < 5) return
    dragging.value = true
    hovered.value = null
    canvas.value?.setPointerCapture(event.pointerId)
  }
  const { offsetWidth, offsetHeight } = canvas.value!
  const degreesPerPixel = 140 / Math.min(offsetWidth, offsetHeight)
  target[0] = Math.min(Math.max(press.view[0] + y * degreesPerPixel, -85), 85)
  target[1] = press.view[1] - x * degreesPerPixel
  requestDraw()
}

function onPointerUp(event: PointerEvent) {
  if (press && !dragging.value) {
    const index = scene()?.pick(event.offsetX, event.offsetY) ?? null
    if (index !== null) {
      showTravel(index)
      emit('select', index)
    }
  }
  release()
}

function release() {
  press = null
  dragging.value = false
}

function onPointerLeave() {
  hovered.value = null
  if (!dragging.value) press = null
}
</script>

<template>
  <div class="travel-globe">
    <canvas
      ref="canvas"
      aria-hidden="true"
      :class="{ dragging, pointing: hovered !== null }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="release"
      @pointerleave="onPointerLeave"
    />
    <p
      v-if="hovered !== null"
      class="travel-globe-label"
      :style="{ transform: `translate(${label.x + 14}px, ${label.y - 14}px)` }"
    >
      {{ travels[hovered]?.title }}
    </p>
  </div>
</template>

<style scoped lang="scss">
.travel-globe {
  position: relative;
  overflow: hidden;

  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    cursor: grab;
    touch-action: pan-y;
    mask-image: linear-gradient(transparent, #000 12%, #000 88%, transparent);

    &.pointing {
      cursor: pointer;
    }

    &.dragging {
      cursor: grabbing;
    }
  }

  .travel-globe-label {
    position: absolute;
    top: 0;
    left: 0;
    margin: 0;
    padding: 0.25rem 0.5rem;
    border: 1px solid #8251e940;
    border-radius: var(--border-radius);
    background-color: #0c0816b0;
    font-size: 0.9rem;
    pointer-events: none;
  }
}
</style>
