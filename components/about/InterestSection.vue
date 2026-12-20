<script lang="ts" setup>
import { Camera, FlaskConical, CircuitBoard, Telescope, TentTree } from 'lucide-vue-next'

defineProps({
  number: {
    type: String,
    required: true,
  },
})

// Seeded so that the server and the browser draw the same sky
function seededRandom(seed: number) {
  return (min: number, max: number) => {
    seed = (seed * 48271) % 2147483647
    return min + (seed / 2147483647) * (max - min)
  }
}

function createSky(seed: number) {
  const random = seededRandom(seed)
  const slots = Array.from({ length: 12 }, (_, i) => {
    const angle = (i + random(-0.4, 0.4)) * Math.PI / 6
    const radius = random(74, 102)
    return {
      x: Math.round(100 + radius * Math.cos(angle)),
      y: Math.round(100 + radius * Math.sin(angle)),
      order: random(0, 1),
    }
  }).sort((a, b) => a.order - b.order)
  const count = Math.floor(random(3, 6))

  return {
    sparkles: slots.slice(0, count).map(({ x, y }) => ({
      x,
      y,
      size: Math.round(random(4, 11)),
      duration: `${random(1.8, 4.5).toFixed(1)}s`,
      delay: `-${random(0, 4.5).toFixed(1)}s`,
    })),
    particles: slots.slice(count).map(({ x, y }) => ({
      x,
      y,
      size: random(0.7, 2.2).toFixed(1),
      opacity: random(0.3, 0.8).toFixed(1),
    })),
  }
}

const interests = [
  { icon: Telescope, colors: ['#b4e2f9', '#8251e9'], ...createSky(1201) },
  { icon: Camera, colors: ['#b4e2f9', '#ad56e3'], ...createSky(318467) },
  { icon: CircuitBoard, colors: ['#df7bf5', '#8251e9'], ...createSky(52711) },
  { icon: FlaskConical, colors: ['#df7bf5', '#5f78ef'], ...createSky(904123) },
  { icon: TentTree, colors: ['#b4e2f9', '#5f78ef'], ...createSky(7700417) },
]
</script>

<template>
  <section id="interest">
    <div class="container">
      <div class="section-title fade-in">
        <h2>
          <span class="section-title-number">{{ number }}.</span>
          {{ $t("about.interest.title") }}
        </h2>
        <hr>
      </div>
      <div
        v-for="({ icon, colors, sparkles, particles }, i) in interests"
        :key="i"
        class="interest fade-in"
      >
        <svg
          class="illustration"
          viewBox="0 0 200 200"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              :id="`interest-${i}`"
              gradientUnits="userSpaceOnUse"
              x1="2"
              y1="2"
              x2="22"
              y2="22"
            >
              <stop :stop-color="colors[0]" />
              <stop
                offset="1"
                :stop-color="colors[1]"
              />
            </linearGradient>
          </defs>
          <component
            :is="icon"
            v-for="layer in ['glow', 'icon']"
            :key="layer"
            :class="layer"
            x="45"
            y="45"
            :size="110"
            :stroke-width="1.5"
            :color="`url(#interest-${i})`"
          />
          <circle
            v-for="({ x, y, size, opacity }, k) in particles"
            :key="k"
            :cx="x"
            :cy="y"
            :r="size"
            :fill="colors[k % 2]"
            :opacity="opacity"
          />
          <path
            v-for="({ x, y, size, duration, delay }, k) in sparkles"
            :key="k"
            class="sparkle"
            :d="`M${x} ${y - size}Q${x} ${y} ${x + size} ${y}Q${x} ${y} ${x} ${y + size}Q${x} ${y} ${x - size} ${y}Q${x} ${y} ${x} ${y - size}`"
            :style="{ animationDuration: duration, animationDelay: delay }"
          />
        </svg>
        <div>
          <h3 :style="{ backgroundImage: `linear-gradient(90deg, ${colors.join()})` }">
            {{ $t(`about.interest.${i + 1}.title`) }}
          </h3>
          <p>{{ $t(`about.interest.${i + 1}.description`) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
section#interest {
  padding-bottom: 4rem;

  @media (max-width: 768px) {
    padding-bottom: 0;
  }
}

.interest {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  align-items: center;
  gap: 3rem;
  margin: 3rem 0;

  &:nth-child(even) {
    grid-template-columns: 1.6fr 1fr;

    > :first-child {
      order: 1;
    }
  }

  h3 {
    width: fit-content;
    margin: 0 0 1rem;
    font-size: 2.5rem;
    color: transparent;
    background-clip: text;
  }

  p {
    margin: 0;
  }

  @media (max-width: 768px) {
    &,
    &:nth-child(even) {
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    &:nth-child(even) > :first-child {
      order: 0;
    }

    h3 {
      font-size: 1.6rem;
    }
  }
}

.illustration {
  width: 100%;
  max-width: 220px;
  margin: 0 auto;
  overflow: visible;

  @media (max-width: 768px) {
    max-width: 160px;
  }
}

.glow {
  filter: blur(8px);
  opacity: 0.7;
}

.sparkle {
  fill: #fff;
  animation: sparkle 3s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
}

@keyframes sparkle {
  50% { opacity: 0.15; }
}
</style>
