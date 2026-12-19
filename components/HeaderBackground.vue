<script lang="ts" setup>
import { useSceneCanvas } from '~/composables/useSceneCanvas'
import { createHeaderScene } from '~/utils/headerScene'

const canvas = ref<HTMLCanvasElement | null>(null)
const drawn = ref(false)
const pointer: [number, number] = [0, 0]
const smoothPointer: [number, number] = [0, 0]
let time = 0
let scroll: number | undefined

useSceneCanvas(canvas, createHeaderScene, (scene, { delta, still }) => {
  if (!still) {
    const target = Math.min(Math.max(window.scrollY / (canvas.value?.offsetHeight || 1), 0), 1)
    const ease = 1 - Math.exp(-delta * 7)
    scroll ??= target
    scroll += (target - scroll) * ease
    smoothPointer[0] += (pointer[0] - smoothPointer[0]) * ease
    smoothPointer[1] += (pointer[1] - smoothPointer[1]) * ease
    time += delta
  }
  scene.render({ time, scroll: scroll ?? 0, pointer: smoothPointer })
  drawn.value = true
})

function onPointerMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  pointer[0] = event.clientX / window.innerWidth * 2 - 1
  pointer[1] = event.clientY / window.innerHeight * 2 - 1
}

onMounted(() => window.addEventListener('pointermove', onPointerMove, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('pointermove', onPointerMove))
</script>

<template>
  <canvas
    ref="canvas"
    class="header-background"
    :class="{ drawn }"
    aria-hidden="true"
  />
</template>

<style scoped lang="scss">
.header-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  mask-image: linear-gradient(#000 70%, transparent);
  opacity: 0;
  transition: opacity 1.5s ease-out;

  &.drawn {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}
</style>
