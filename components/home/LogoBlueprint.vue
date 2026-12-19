<script lang="ts" setup>
defineProps<{ drawn: boolean }>()

const shapes = [
  { color: '#b4b4b4', area: '581.9 739 657.5 739 657.5 567.5 581.9 436.6', spine: 'M619.7 745V430', shift: [-30, 14] },
  { color: '#ffffff', area: '581.9 436.6 669.2 436.6 775.5 620.5 731.8 696.2', spine: 'M610.5 410.6L770.5 687.7', shift: [-10, -34] },
  { color: '#b4b4b4', area: '775.5 620.5 731.8 696.2 756.5 739 794.3 739 947 474.4 859.8 474.4', spine: 'M748 743.6L918 449.2', shift: [0, 30] },
  { color: '#ffffff', area: '947 474.4 1035.5 474.4 1035.5 739 837.9 739 881.6 663.3 959.9 663.3 959.9 549.9 903.4 549.9', spine: 'M895 512.2H997.7V701.2H830', shift: [44, 0] },
  { color: '#ffffff', area: '1035.5 436.6 1035.5 361 794.3 361 731.7 469.3 775.4 544.9 837.9 436.6', spine: 'M738.7 532.8L816 398.8H1045', shift: [18, -36] },
]

const outlines = [
  'M1035.5,436.6V361H794.3l-62.6,108.3l43.7,75.6l62.5-108.3H1035.5',
  'M581.9,739h75.6V567.5l99,171.4h37.8l109.1-189h56.5v113.4h-78.3L837.9,739h197.6V474.4H859.8 l-84.3,146.1L669.2,436.6h-87.3V739',
]

const lines = [
  'M653.5,560.7L471.9,246',
  'M665.2,429.8L537.4,208.3',
  'M487.3,246.3l42.6-24.6',
  'M1043.4,739h308.3',
  'M1043.4,474.4h308.3',
  'M1343.7,725.7V487.6',
  'M1043.4,436.6h308.3',
  'M1343.7,461.2v-11.4',
  'M1043.4,361.1h308.3',
  'M1343.7,423.4v-49.1',
  'M727.8,462.5L570.1,189.3',
  'M552.8,208.5l9.8-5.7',
  'M574,436.6H260.2',
  'M574,739H260.2',
  'M268.1,449.9v275.8',
  'M581.9,746.9v45.8',
  'M657.5,746.9v45.8',
  'M595.1,784.8h49.2',
  'M837.9,746.9v79.4',
  'M1035.4,746.9v79.4',
  'M851.1,818.3h171.1',
  'M1035.4,466.5V158.4',
  'M859.8,466.5V158.4',
  'M1022.2,166.3H873',
  'M771.4,627.4L582.2,955.2',
  'M790.3,745.9L647.6,993.1',
  'M597.6,955l42.5,24.6',
]

const arrows = [
  'M486.2,244.3l2.2,3.8l-12.6,4.7L486.2,244.3z',
  'M528.7,219.8l2.2,3.8l10.3-8.5L528.7,219.8z',
  'M1341.5,725.7h4.4l-2.2,13.3L1341.5,725.7z',
  'M1341.5,487.6h4.4l-2.2-13.2L1341.5,487.6z',
  'M1341.5,461.2h4.4l-2.2,13.2L1341.5,461.2z',
  'M1341.5,449.9h4.4l-2.2-13.3L1341.5,449.9z',
  'M1341.5,423.4h4.4l-2.2,13.2L1341.5,423.4z',
  'M1341.5,374.3h4.4l-2.2-13.2L1341.5,374.3z',
  'M551.7,206.6l2.2,3.8l-12.6,4.7L551.7,206.6z',
  'M561.5,200.9l2.2,3.8l10.4-8.6L561.5,200.9z',
  'M265.8,449.9h4.4l-2.2-13.3L265.8,449.9z',
  'M265.8,725.7h4.4l-2.2,13.3L265.8,725.7z',
  'M595.1,782.6v4.4l-13.2-2.2L595.1,782.6z',
  'M644.3,782.6v4.4l13.2-2.2L644.3,782.6z',
  'M851.1,816.1v4.4l-13.2-2.2L851.1,816.1z',
  'M1022.2,816.1v4.4l13.2-2.2L1022.2,816.1z',
  'M1022.2,164.1v4.5l13.2-2.2L1022.2,164.1z',
  'M873,164.1v4.5l-13.2-2.2L873,164.1z',
  'M598.6,953.1l-2.2,3.8l-10.4-8.6L598.6,953.1z',
  'M641.2,977.6l-2.2,3.8l12.6,4.7L641.2,977.6z',
]

const labels = [
  { text: '10', transform: 'translate(497.0 235.7) rotate(-30)' },
  { text: '35', transform: 'translate(1338.7 618.0) rotate(-90)' },
  { text: '5', transform: 'translate(1338.7 461.7) rotate(-90)' },
  { text: '10', transform: 'translate(1338.7 410.7) rotate(-90)' },
  { text: '5', transform: 'translate(551.0 204.5) rotate(-30)' },
  { text: '40', transform: 'translate(263.1 598.8) rotate(-90)' },
  { text: '10', transform: 'translate(609.4 780.3) rotate(0)' },
  { text: '26.13', transform: 'translate(914.2 813.9) rotate(0)' },
  { text: '23.25', transform: 'translate(925.1 161.9) rotate(0)' },
  { text: '10', transform: 'translate(612.8 958.1) rotate(30)' },
]

function partStyle(i: number) {
  const [x, y] = shapes[i]!.shift
  return { '--shift': `${x}px, ${y}px`, 'transitionDelay': `${i * 50}ms` }
}

function moveGlow(event: PointerEvent) {
  const element = event.currentTarget as HTMLElement
  const { left, top } = element.getBoundingClientRect()
  element.style.setProperty('--x', `${event.clientX - left}px`)
  element.style.setProperty('--y', `${event.clientY - top}px`)
}
</script>

<template>
  <div
    class="blueprint"
    :class="{ drawn }"
    aria-hidden="true"
    @pointermove="moveGlow"
  >
    <svg
      class="glow"
      viewBox="250 150 1112 855"
    >
      <polygon
        v-for="({ area }, i) in shapes"
        :key="area"
        class="part"
        :points="area"
        :style="partStyle(i)"
      />
    </svg>
    <svg viewBox="250 150 1112 855">
      <g class="fill">
        <template
          v-for="({ color, area, spine }, i) in shapes"
          :key="`shape-${i}`"
        >
          <clipPath :id="`logo-shape-${i}`">
            <polygon :points="area" />
          </clipPath>
          <g
            class="part"
            :clip-path="`url(#logo-shape-${i})`"
            :style="partStyle(i)"
          >
            <path
              class="shape"
              pathLength="1"
              :d="spine"
              :stroke="color"
              :style="{ transitionDelay: `${1200 + i * 320}ms` }"
            />
          </g>
        </template>
      </g>
      <g class="drawing">
        <path
          v-for="(d, i) in lines"
          :key="`line-${i}`"
          class="line"
          pathLength="1"
          :d="d"
          :style="{ transitionDelay: `${i * 50}ms` }"
        />
        <path
          class="arrows"
          :d="arrows.join('')"
        />
        <text
          v-for="{ text, transform } in labels"
          :key="transform"
          :transform="transform"
        >
          {{ text }}
        </text>
        <path
          v-for="(d, i) in outlines"
          :key="`outline-${i}`"
          class="outline"
          pathLength="1"
          :d="d"
        />
      </g>
    </svg>
  </div>
</template>

<style lang="scss" scoped>
.blueprint {
  position: relative;
  pointer-events: none;

  &.drawn {
    pointer-events: auto;
    transition: pointer-events 0s 3.5s allow-discrete;
  }
}

.part {
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.glow {
  position: absolute;
  inset: 0;
  fill: var(--secondary-color);
  filter: blur(12px);
  mask-image: radial-gradient(circle 110px at var(--x) var(--y), #000, transparent);
  opacity: 0;
  transition: opacity 0.4s var(--easing);
}

.line,
.outline {
  fill: none;
  stroke: var(--secondary-color);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0;
}

.line {
  stroke-width: 3.5;
  transition: stroke-dashoffset 1.1s var(--easing), opacity 0.1s;
}

.outline {
  stroke-width: 6;
  transition: stroke-dashoffset 1.9s var(--easing) 0.4s, opacity 0.1s 0.4s;
}

.arrows,
text {
  fill: var(--secondary-color);
  opacity: 0;
  transition: opacity 0.6s var(--easing) 1.1s;
}

text {
  font-size: 28px;
}

.drawing {
  transition: opacity 0.7s var(--easing) 2.8s;
}

.shape {
  fill: none;
  stroke-width: 90;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}

.drawn {
  &:hover {
    .glow {
      opacity: 0.35;
    }

    .part {
      transform: translate(var(--shift));
    }
  }

  .line,
  .outline {
    stroke-dashoffset: 0;
    opacity: 1;
  }

  .line {
    opacity: 0.6;
  }

  .arrows,
  text {
    opacity: 0.8;
  }

  .drawing {
    opacity: 0;
  }

  .shape {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .blueprint.drawn,
  svg,
  svg * {
    transition: none;
  }

  .drawn:hover .part {
    transform: none;
  }
}
</style>
