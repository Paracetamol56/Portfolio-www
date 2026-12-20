<script lang="ts" setup>
import { Sparkles } from 'lucide-vue-next'
import LogoBlueprint from '~/components/home/LogoBlueprint.vue'
import UnderlinedButton from '../UnderlinedButton.vue'

defineProps({
  number: {
    type: String,
    required: true,
  },
})

const localePath = useLocalePath()
const intro = ref<HTMLElement>()
const revealed = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return
    revealed.value = true
    observer?.disconnect()
  }, { threshold: 0.4 })
  observer.observe(intro.value!)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="about">
    <div class="container">
      <div class="section-title fade-in">
        <h2>
          <span class="section-title-number">{{ number }}.</span>
          {{ $t("home.about.title") }}
        </h2>
        <hr>
      </div>
      <div
        ref="intro"
        class="intro"
        :class="{ revealed }"
      >
        <div class="side">
          <div class="logo">
            <LogoBlueprint :drawn="revealed" />
          </div>
          <div class="about-link">
            <UnderlinedButton :href="localePath('/about')">
              {{ $t("home.about.more") }}
            </UnderlinedButton>
          </div>
        </div>
        <div class="text">
          <h3 class="fillTextWithgradient">
            {{ $t("home.about.hello") }}
          </h3>
          <p
            v-for="topic in ['do', 'like']"
            :key="topic"
          >
            <span>// {{ $t(`home.about.${topic}.label`) }}</span>
            {{ $t(`home.about.${topic}.text`) }}
          </p>
        </div>
      </div>
      <SocialList />
      <div class="about-spotlight">
        <div class="about-spotlight fade-in">
          <h3 class="about-spotlight-title">
            <Sparkles />Spotlight
          </h3>
          <ul class="about-spotlight-list">
            <li class="about-spotlight-item">
              <h4 class="about-spotlight-subtitle">
                Dev website
              </h4>
              <div class="about-spotlight-item-content">
                <NuxtImg
                  src="/img/spotlights/dev.png"
                  format="webp"
                  placeholder
                  loading="lazy"
                  quality="50"
                  alt="Dev website"
                  class="about-spotlight-logo"
                  width="75"
                  height="75"
                />
                <div>
                  <p class="about-spotlight-description">
                    A blog to share my knowledge and my projects.
                  </p>
                  <UnderlinedButton
                    href="https://dev.matheo-galuba.com"
                    target="_blank"
                  >
                    Go
                  </UnderlinedButton>
                </div>
              </div>
            </li>
            <li class="about-spotlight-item">
              <h4 class="about-spotlight-subtitle">
                Ticketing
              </h4>
              <div class="about-spotlight-item-content">
                <NuxtImg
                  src="/img/spotlights/ticket.png"
                  format="webp"
                  placeholder
                  loading="lazy"
                  quality="50"
                  alt="Ticketing"
                  class="about-spotlight-logo"
                  width="75"
                  height="75"
                />
                <div>
                  <p class="about-spotlight-description">
                    A personal ticketing system.
                  </p>
                  <UnderlinedButton
                    href="https://ticket.matheo-galuba.com"
                    target="_blank"
                  >
                    Go
                  </UnderlinedButton>
                </div>
              </div>
            </li>
            <li class="about-spotlight-item">
              <h4 class="about-spotlight-subtitle">
                Les actus de Bob
              </h4>
              <div class="about-spotlight-item-content">
                <NuxtImg
                  src="/img/spotlights/actus-de-bob.png"
                  format="webp"
                  placeholder
                  loading="lazy"
                  quality="50"
                  alt="Les actus de Bob"
                  class="about-spotlight-logo"
                  width="75"
                  height="75"
                />
                <div>
                  <p class="about-spotlight-description">
                    A blog about useless facts.
                  </p>
                  <UnderlinedButton
                    href="https://actus-de-bob.fun"
                    target="_blank"
                  >
                    Go
                  </UnderlinedButton>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.intro {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 4rem;
  margin: 4rem 0;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
    margin: 2rem 0;
  }
}

.side {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.75rem;

  @media (max-width: 768px) {
    margin-top: 1rem;
  }
}

.about-link {
  position: relative;
  z-index: 1;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.9s var(--easing) 2.9s;
}

.logo {
  position: relative;
  width: 7.5rem;
  height: 6.5rem;

  > div {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 17.5rem;
    transform: translate(-50%, -47%);
  }
}

.text {
  h3,
  p {
    opacity: 0;
    filter: blur(12px);
    transform: translateX(-2rem);
    transition: opacity 0.9s var(--easing), filter 0.9s var(--easing), transform 0.9s var(--easing);
  }

  h3 {
    width: fit-content;
    margin: 0 0 1.5rem;
    font-size: 2.25rem;
    transition-delay: 0.3s;

    @media (max-width: 768px) {
      font-size: 1.75rem;
    }
  }

  p {
    margin: 0 0 1.25rem;
    font-size: 1.1rem;
    line-height: 1.6;
    transition-delay: 1.2s;

    &:last-child {
      margin: 0;
      transition-delay: 2.1s;
    }
  }

  span {
    display: block;
    color: var(--comment-color);
  }
}

.revealed {
  .about-link {
    opacity: 1;
  }

  .text > * {
    opacity: 1;
    filter: none;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .about-link,
  .text > * {
    transition: none !important;
  }
}

section#about {
  .about-spotlight {
    margin-top: 32px;

    .about-spotlight-title {
      font-size: 1.5rem;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .about-spotlight-list {
      display: grid;
      list-style: none;
      grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
      gap: 16px;
      padding: 0;

      .about-spotlight-item {
        .about-spotlight-subtitle {
          font-size: 1.25rem;
          margin-bottom: 12px;
        }

        .about-spotlight-item-content {
          display: flex;
          align-items: center;
          gap: 16px;

          .about-spotlight-logo {
            height: 75px;
          }

          .about-spotlight-description {
            font-size: 1rem;
            margin-top: 0;
            margin-bottom: 8px;
          }

          .about-spotlight-link {
            font-size: 1rem;
            color: var(--color-primary);
            text-decoration: none;

            &:hover {
              text-decoration: underline;
            }
          }
        }
      }
    }
  }
}
</style>
