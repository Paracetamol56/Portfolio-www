<script lang="ts" setup>
import { Bot, Brain, Code, Cog, ListTodo, ServerCog } from 'lucide-vue-next'

const icons = [Code, Cog, Brain, ListTodo, Bot, ServerCog]
</script>

<template>
  <ul
    class="cards light-cards"
    @pointermove="moveCardLight"
  >
    <li
      v-for="(icon, i) in icons"
      :key="i"
      class="card light-card fade-in"
      tabindex="0"
    >
      <component
        :is="icon"
        :size="64"
        :stroke-width="1.5"
        aria-hidden="true"
      />
      <div class="content">
        <h4>{{ $t(`about.skills.keywords.${i + 1}.name`) }}</h4>
        <p>{{ $t(`about.skills.keywords.${i + 1}.description`) }}</p>
      </div>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin: 2rem 0;
  padding: 0;
  list-style: none;

  @media (max-width: 1199px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
  }
}

.card {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 250px;
  padding: 1rem;
  background-image: linear-gradient(135deg, #2c1b4fa0, #11141680);
  text-align: center;

  > svg {
    position: absolute;
    top: 60px;
    color: var(--secondary-color);
    filter: drop-shadow(0 0 14px #8251e9);
    transition: transform 0.5s var(--easing), opacity 0.5s var(--easing), filter 0.5s var(--easing);
  }
}

.content {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-rows: 5.5rem auto 0fr;
  transition: grid-template-rows 0.5s var(--easing);

  h4 {
    grid-row: 2;
    margin: 0;
    font-size: 1.1rem;
  }

  p {
    grid-row: 3;
    min-height: 0;
    margin: 0;
    overflow: hidden;
    font-size: 0.85rem;
    line-height: 1.5;
    opacity: 0;
    transition: opacity 0.4s var(--easing);

    &::before {
      content: "";
      display: block;
      height: 0.75rem;
    }
  }
}

@mixin open {
  > svg {
    opacity: 0.25;
    filter: blur(4px);
    transform: translateY(30px) scale(2.6);
  }

  .content {
    grid-template-rows: 0rem auto 1fr;
  }

  p {
    opacity: 1;
  }
}

.card:hover,
.card:focus-visible {
  @include open;
}

@media (hover: none) {
  .card {
    height: auto;
    padding: 1.5rem 1rem;
    flex-direction: column;
    gap: 1rem;

    &,
    &:hover,
    &:focus-visible {
      > svg {
        position: static;
        opacity: 1;
        filter: drop-shadow(0 0 14px #8251e9);
        transform: none;
      }

      .content {
        grid-template-rows: 0rem auto 1fr;
      }

      p {
        opacity: 1;
      }
    }
  }
}

@media (hover: none) and (max-width: 600px) {
  .card {
    flex-direction: row;
    justify-content: flex-start;
    align-items: flex-start;
    padding: 1.25rem 1rem;
    text-align: left;

    > svg {
      flex-shrink: 0;
      width: 2.5rem;
      height: 2.5rem;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .card,
  .card * {
    transition: none;
  }
}
</style>
