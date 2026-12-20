<template>
  <PhotoCard
    :src="project.thumbnail"
    :date="`${project.dates.start} - ${project.dates.end}`.replaceAll(/(\d)-(?=\d)/g, '$1/')"
    :number="project.number"
    :title="project.title"
    class="project-card"
  >
    <p>{{ project.subtitle }}</p>
    <ul>
      <li
        v-for="tag in project.tags"
        :key="tag"
      >
        <span>#</span>{{ tag }}
      </li>
    </ul>
    <UnderlinedButton :href="localePath(`/project/${slug}`)">
      {{ $t("see-more") }}
    </UnderlinedButton>
  </PhotoCard>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import slugify from 'slugify'

type Project = Pick<ContentCollectionItem, 'number' | 'title' | 'subtitle' | 'thumbnail' | 'dates' | 'tags' | 'status'>

const localePath = useLocalePath()

const props = defineProps<{ project: Project }>()

const slug = computed(() =>
  `${props.project.number}-${slugify(props.project.title, {
    lower: true,
    strict: true,
  })}`,
)

const updateFadeInElements = () => {
  const fadeInElements = document.getElementsByClassName('fade-in')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear')
        }
      })
    },
    {
      threshold: 0.15,
    },
  )

  for (let i = 0; i < fadeInElements.length; i++) {
    if (fadeInElements[i].getBoundingClientRect().top < window.innerHeight) {
      fadeInElements[i].classList.add('appear')
    }
    else {
      observer.observe(fadeInElements[i])
    }
  }
}

onMounted(() => {
  updateFadeInElements()
})
</script>

<style lang="scss" scoped>
.project-card {
  --open-opacity: 0.3;
}

p {
  margin: 0.5rem 0;
}

ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.75rem;
  margin: 0 0 0.75rem;
  padding: 0;
  list-style: none;
}

span {
  color: var(--secondary-color);
}

a {
  display: inline-block;
  margin-bottom: 4px;
}
</style>
