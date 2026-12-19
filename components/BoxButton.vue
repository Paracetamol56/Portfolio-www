<script lang="ts" setup>
import { NuxtLink } from '#components'

defineProps<{
  href?: string
  target?: string
  noArrow?: boolean
}>()
</script>

<template>
  <component
    :is="href ? NuxtLink : 'button'"
    class="button"
    v-bind="href ? { to: href, target } : {}"
  >
    <slot />
    <svg
      v-if="!noArrow"
      class="arrow"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M6.75 3.75L11 8L6.75 12.25" />
      <path
        class="stem"
        d="M1.75 8H11"
      />
    </svg>
  </component>
</template>

<style lang="scss" scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 46px;
  padding: 0.4rem 1.25rem;
  border: none;
  border-radius: var(--border-radius);
  background-color: #8251e933;
  color: var(--text-color);
  font-family: "Fira Code", monospace;
  font-size: 1.1rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.25s var(--easing);

  &:hover,
  &:focus-visible {
    background-color: #8251e973;

    .arrow {
      --shift: 4px;
    }

    .stem {
      stroke-dashoffset: 20;
    }
  }

  &:focus-visible {
    outline: 2px solid var(--secondary-color);
    outline-offset: -2px;
  }
}

.arrow {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--secondary-color);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: translateX(var(--shift, 0));
  transition: transform 0.25s var(--easing);
}

.stem {
  stroke-dasharray: 10;
  stroke-dashoffset: 10;
  transition: stroke-dashoffset 0.25s var(--easing);
}
</style>
