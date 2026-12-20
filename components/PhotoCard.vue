<script lang="ts" setup>
defineProps<{
  src: string
  date: string
  number: string | number
  title: string
}>()
</script>

<template>
  <div class="photo-card light-card">
    <NuxtImg
      :src="src"
      format="webp"
      width="900"
      quality="75"
      placeholder
      alt=""
    />
    <div class="text">
      <p class="date">
        {{ date }}
      </p>
      <h3><span>{{ String(number).padStart(2, '0') }}.</span> {{ title }}</h3>
      <div class="details">
        <div>
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.photo-card {
  aspect-ratio: 16 / 9;
  background-color: var(--background-color);

  @media (max-width: 576px) {
    aspect-ratio: auto;
    height: 280px;
  }

  > img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s var(--easing), opacity 0.5s var(--easing);
  }
}

.text {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: end;
  height: 100%;
  min-height: inherit;
  padding: 1.5rem 1.5rem 2rem;
  background-image: linear-gradient(transparent 35%, #0c0816e6 85%);
}

.date {
  margin: 0 0 0.25rem;
  color: var(--secondary-color);

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
}

h3 {
  margin: 0;
  font-size: 2rem;
  font-weight: 500;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }

  span {
    color: var(--secondary-color);
    font-weight: 700;
  }
}

.details {
  display: grid;
  grid-template-rows: 0fr;
  font-weight: 300;
  opacity: 0;
  transition: opacity 0.4s var(--easing), grid-template-rows 0.5s var(--easing);

  > div {
    min-height: 0;
    overflow: hidden;
  }

  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
}

@mixin open {
  .details {
    grid-template-rows: 1fr;
    opacity: 1;
  }
}

.photo-card:hover,
.photo-card:focus-visible,
.photo-card:focus-within {
  @include open;

  > img {
    opacity: var(--open-opacity, 0.6);
    transform: scale(1.1);
  }
}

@media (hover: none) {
  .photo-card {
    @include open;

    &,
    &:hover,
    &:focus-within {
      > img {
        opacity: 1;
        transform: none;
      }
    }
  }

  .text {
    background-image: linear-gradient(transparent 15%, #0c0816d9 60%, #0c0816);
  }
}

@media (prefers-reduced-motion: reduce) {
  .photo-card > img,
  .details {
    transition: none;
  }
}
</style>
