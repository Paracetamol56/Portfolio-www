<script lang="ts" setup>
import ProjectTile from '~/components/project/ProjectTile.vue'

const { locale } = useI18n()

const { data } = await useAsyncData(
  `projects-${locale.value}`,
  () => queryCollection(locale.value)
    .select('number', 'title', 'subtitle', 'thumbnail', 'dates', 'tags', 'path')
    .order('number', 'DESC')
    .all(),
)
</script>

<template>
  <section id="projects">
    <div
      class="container project-list light-cards"
      @pointermove="moveCardLight"
    >
      <ProjectTile
        v-for="project in data"
        :key="project.number"
        :project="project"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
.project-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3.5rem 2rem;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 2.5rem;
  }
}
</style>
