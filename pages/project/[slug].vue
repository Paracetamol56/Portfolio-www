<script lang="ts" setup>
import { updateFadeInElements } from '~/app.vue'
import { Brain, Brush, ExternalLink, FileDown, Hash } from 'lucide-vue-next'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const localePath = useLocalePath()
const { locale } = useI18n()
const route = useRoute()
const setI18nParams = useSetI18nParams()

const slug = computed(() => route.params.slug as string)

const { data, error } = await useAsyncData(
  `page-${locale.value}-${slug.value}`,
  async () => {
    try {
      // 1. Try querying the content collection matching current locale
      let content = await queryCollection(locale.value as any)
        .path(`/${locale.value}/${slug.value}`)
        .first()

      // Fallback: try without the leading locale prefix
      if (!content) {
        content = await queryCollection(locale.value as any)
          .path(`/${slug.value}`)
          .first()
      }

      if (!content) return null

      const projects = await queryCollection(locale.value as any)
        .select('number', 'title', 'path')
        .all()
      const neighbour = (offset: number) => projects.find(({ number }) => number === content.number + offset)

      return { content, previous: neighbour(-1), next: neighbour(1) }
    }
    catch (e) {
      console.error(`Error fetching project data for slug: ${slug.value}`, e)
      return null
    }
  },
  { watch: [locale, slug] },
)

// Gracefully handle missing content with a proper 404 response
if (!data.value || !data.value.content || error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `Project not found: ${route.fullPath}`,
    fatal: true,
  })
}

// Map the alternate language slugs to @nuxtjs/i18n
// This resolves /project/[fr-slug] vs /fr/project/[en-slug] cross-linking errors during SSR/prerendering
const content = data.value.content
const slugEn = content.slugEn || content.slug_en || (locale.value === 'en' ? slug.value : null)
const slugFr = content.slugFr || content.slug_fr || (locale.value === 'fr' ? slug.value : null)

if (slugEn || slugFr) {
  setI18nParams({
    en: { slug: slugEn || slug.value },
    fr: { slug: slugFr || slug.value },
  })
}

// Dynamic page head setup
useHead({
  title: content.title,
  meta: [
    { name: 'description', content: content.subtitle },
    { name: 'og:title', content: content.title },
    { name: 'og:description', content: content.subtitle },
    { name: 'twitter:title', content: content.title },
    { name: 'twitter:description', content: content.subtitle },
  ],
})

const icons: Record<string, Component> = { download: FileDown, web: ExternalLink, csharp: Hash, adobephotoshop: Brush }

onMounted(() => {
  updateFadeInElements()
})
</script>

<template>
  <div>
    <Header
      class="project-header"
      :title="data.content?.title ?? ''"
      :subtitle="data.content?.subtitle"
    >
      <p class="header-dates">
        {{ data.content?.dates?.start.replaceAll("-", "/") }} -
        {{ data.content?.dates?.end.replaceAll("-", "/") }}
      </p>
      <ul class="header-tags">
        <li
          v-for="tag in data.content?.tags"
          :key="tag"
        >
          <span class="colored">#</span>{{ tag }}
        </li>
      </ul>
    </Header>
    <main class="container">
      <div class="gallery">
        <ClientOnly>
          <Swiper
            v-if="content.images?.length > 1"
            :navigation="true"
            :pagination="{ clickable: true }"
            :grab-cursor="true"
            :modules="[Navigation, Pagination]"
          >
            <SwiperSlide
              v-for="(image, i) in content.images"
              :key="image"
            >
              <NuxtImg
                :src="image"
                format="webp"
                width="1728"
                quality="75"
                :alt="`${content.title} ${i + 1}`"
              />
            </SwiperSlide>
          </Swiper>
          <NuxtImg
            v-else
            :src="content.images?.[0] ?? content.thumbnail"
            format="webp"
            width="1728"
            quality="75"
            :alt="content.title"
          />
        </ClientOnly>
      </div>
      <ul
        v-if="content.links?.length"
        class="links"
      >
        <li
          v-for="link in content.links"
          :key="link.url"
        >
          <BoxButton
            :href="link.url"
            target="_blank"
          >
            <component
              :is="icons[link.icon]"
              v-if="icons[link.icon]"
              :size="20"
              aria-hidden="true"
            />
            <img
              v-else
              :src="`https://cdn.simpleicons.org/${link.icon}/f5f3fa`"
              alt=""
            >
            <span v-html="link.name" />
          </BoxButton>
        </li>
      </ul>
      <div class="details">
        <article>
          <ContentRenderer :value="content" />
        </article>
        <aside>
          <div
            v-if="!content.ai"
            class="no-ai"
          >
            <BoxButton
              type="button"
              no-arrow
              aria-describedby="no-ai-tooltip"
            >
              <Brain
                :size="18"
                aria-hidden="true"
              />
              {{ $t("project.no-ai") }}
            </BoxButton>
            <p
              id="no-ai-tooltip"
              role="tooltip"
            >
              {{ $t("project.no-ai.tooltip") }}
            </p>
          </div>
          <section>
            <h2 class="fillTextWithgradient">
              {{ $t("project.status") }}
            </h2>
            <p>{{ content.status }}</p>
          </section>
          <section>
            <h2 class="fillTextWithgradient">
              {{ $t("project.technologies") }}
            </h2>
            <ul>
              <li
                v-for="technology in content.technologies"
                :key="technology.name"
                class="technology"
              >
                <component
                  :is="icons[technology.icon]"
                  v-if="icons[technology.icon]"
                  :size="28"
                  aria-hidden="true"
                />
                <img
                  v-else
                  :src="`https://cdn.simpleicons.org/${technology.icon}/f5f3fa`"
                  alt=""
                >
                <div>
                  {{ technology.name }}
                  <p>// {{ technology.description }}</p>
                </div>
              </li>
            </ul>
          </section>
          <section>
            <h2 class="fillTextWithgradient">
              {{ $t("project.team") }}
            </h2>
            <ul>
              <li
                v-for="member in content.team"
                :key="member.name"
              >
                {{ member.name }}
                <p>// {{ member.role }}</p>
              </li>
            </ul>
          </section>
        </aside>
      </div>
      <nav class="neighbours">
        <NuxtLink
          v-if="data.previous"
          :to="localePath(`/project/${data.previous.path.split('/').pop()}`)"
        >
          <span>‹ {{ $t("project.nav.last") }}</span>
          {{ data.previous.title }}
        </NuxtLink>
        <NuxtLink
          v-if="data.next"
          class="next"
          :to="localePath(`/project/${data.next.path.split('/').pop()}`)"
        >
          <span>{{ $t("project.nav.next") }} ›</span>
          {{ data.next.title }}
        </NuxtLink>
      </nav>
    </main>
  </div>
</template>

<style lang="scss" scoped>
.project-header {
  padding-top: 200px;

  @media (max-width: 768px) {
    padding-top: 160px;
  }
}

.no-ai {
  position: relative;
  z-index: 4;
  color: var(--text-color);
  width: fit-content;
  margin-bottom: 2rem;

  button {
    font-size: 0.85rem;
    text-align: left;
    cursor: help;
  }

  svg {
    flex-shrink: 0;
    color: var(--secondary-color);
  }

  p {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    width: 15rem;
    margin: 0;
    padding: 0.75rem 1rem;
    border: 1px solid #8251e980;
    border-radius: var(--border-radius);
    background-color: var(--background-color);
    font-size: 0.85rem;
    line-height: 1.5;
    visibility: hidden;
    opacity: 0;
    transition: opacity 0.2s var(--easing), visibility 0.2s;
  }

  &:hover p,
  &:focus-within p {
    visibility: visible;
    opacity: 1;
  }
}

.header-dates {
  margin: 0;
  color: var(--secondary-color);
}

.header-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.25rem 1rem;
  margin: 0.75rem 0 0;
  padding: 0;
  list-style: none;

  .colored {
    color: var(--secondary-color);
  }
}

.gallery {
  margin-top: 2rem;
  aspect-ratio: 16 / 9;
  border-radius: 10px;

  .swiper {
    height: 100%;
    border-radius: inherit;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: inherit;
    object-fit: cover;
  }
}

.links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;

  img {
    width: 20px;
    height: 20px;
  }

  @media (max-width: 768px) {
    gap: 0.75rem;

    :deep(.button) {
      padding: 0.4rem 1rem;
      font-size: 0.95rem;
    }

    :deep(.arrow) {
      display: none;
    }
  }
}

.details {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 15rem;
  gap: 4rem;
  margin: 4rem 0;

  @media (max-width: 991px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 3rem;
    margin: 3rem 0;
  }
}

article {
  line-height: 1.7;
  color: var(--text-color);

  :deep(h1) {
    margin: 2.5rem 0 1rem;
    font-size: 1.6rem;
  }

  :deep(> div > :first-child) {
    margin-top: 0;
  }
}

aside {
  h2 {
    margin: 0 0 0.75rem;
    font-size: 1.2rem;
  }

  section {
    margin: 0 0 2rem;
    padding: 0;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    margin-bottom: 0.75rem;
  }

  p {
    margin: 0;
  }

  li p {
    font-size: 0.85rem;
    color: var(--comment-color);
  }

  .technology {
    display: flex;
    align-items: center;
    gap: 0.75rem;

    img,
    svg {
      flex-shrink: 0;
      width: 28px;
      height: 28px;
    }
  }
}

.neighbours {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 4rem;
  padding-top: 1.5rem;
  border-top: 1px solid #8251e940;

  a {
    color: var(--text-color);
    text-decoration: none;

    &:hover {
      color: var(--secondary-color);
    }
  }

  .next {
    margin-left: auto;
    text-align: right;
  }

  span {
    display: block;
    font-size: 0.85rem;
    color: var(--secondary-color);
  }
}
</style>
