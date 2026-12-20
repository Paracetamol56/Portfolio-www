<script lang="ts" setup>
defineProps<{
  project: {
    number: number
    title: string
    subtitle: string
    thumbnail: string
    path: string
    dates: { start: string, end: string }
    tags: string[]
  }
}>()

const localePath = useLocalePath()

function years({ start, end }: { start: string, end: string }) {
  return [...new Set([start.slice(-4), end.slice(-4)])].join(' - ')
}
</script>

<template>
  <NuxtLink
    class="tile"
    :to="localePath(`/project/${project.path.split('/').pop()}`)"
  >
    <div class="tile-image light-card">
      <NuxtImg
        :src="project.thumbnail"
        format="webp"
        width="840"
        quality="75"
        loading="lazy"
        alt=""
      />
    </div>
    <div class="tile-title">
      <h2><span>{{ String(project.number).padStart(2, '0') }}.</span> {{ project.title }}</h2>
      <p>{{ years(project.dates) }}</p>
    </div>
    <p>{{ project.subtitle }}</p>
    <ul>
      <li
        v-for="tag in project.tags"
        :key="tag"
      >
        #{{ tag }}
      </li>
    </ul>
  </NuxtLink>
</template>

<style lang="scss" scoped>
.tile {
  display: block;
  color: var(--text-color);
  text-decoration: none;

  p {
    margin: 0.5rem 0;
    font-weight: 300;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0 0.75rem;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: 0.85rem;
    color: var(--comment-color);
  }

  &:hover img,
  &:focus-visible img {
    transform: scale(1.04);
  }
}

.tile-image {
  aspect-ratio: 16 / 9;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s var(--easing);
  }
}

.tile-title {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  margin-top: 1rem;

  h2 {
    min-width: 0;
    margin: 0;
    font-size: 1.25rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }

  span,
  p {
    color: var(--secondary-color);
  }

  span {
    font-weight: 700;
  }

  p {
    margin: 0;
    font-size: 0.85rem;
    white-space: nowrap;
  }
}
</style>
