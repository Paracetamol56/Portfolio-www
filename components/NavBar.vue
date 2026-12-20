<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, locales } = useI18n()
const localePath = useLocalePath()
const availableLocales = computed(() => {
  return locales.value.filter(i => i.code !== locale.value)
})

const route = useRoute()
const navActive = ref(false)
const scrolled = ref(false)
const linkList = ref<NodeListOf<HTMLAnchorElement>>()

onMounted(() => {
  linkList.value = document.querySelectorAll('.nav-menu-list-element a')
  updateActive(window.location.href)

  updateScrolled()
  window.addEventListener('scroll', updateScrolled, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrolled)
  window.removeEventListener('keydown', onKeydown)
})

watch(() => route.fullPath, () => {
  navActive.value = false
})

const onClick = (event: MouseEvent) => {
  const target = event.target as Element
  if (target.closest('a') || !target.closest('.nav-menu')) navActive.value = false
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') navActive.value = false
}

const updateScrolled = () => {
  scrolled.value = window.scrollY > 20
}

const updateActive = (path: string) => {
  linkList.value?.forEach((link: HTMLAnchorElement) => {
    link.classList.remove('active')
    if (link.href === path) {
      link.classList.add('active')
    }
  })
}
</script>

<template>
  <nav
    id="navbar"
    :class="{ glass: scrolled || navActive }"
    @click="onClick"
  >
    <div
      class="nav-backdrop"
      :class="{ shown: navActive }"
    />
    <div class="nav-container container">
      <div class="nav-logo">
        <NuxtLink
          class="nav-logo-link coloredOnHover"
          :to="localePath('/')"
        >
          <svg
            class="nav-logo-svg"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1080 900"
          >
            <polygon
              class="cls-1"
              points="346.07 287.66 512.15 0 1080 0 1080 180 616.07 180 450 467.66 346.07 287.66"
            />
            <polygon
              class="cls-1"
              points="450 647.56 180 180 0 180 180 540 346.07 827.65 450 647.56"
            />
            <polygon
              class="cls-1"
              points="1080 269.9 1080 900 630 900 720 720 900 720 900 449.9 771.91 450 875.86 269.95 1080 269.9"
            />
            <polygon
              class="cls-2"
              points="667.98 270 346.07 827.65 387.85 900 512.1 900 875.86 269.95 667.98 270"
            />
            <polygon
              class="cls-2"
              points="0 900 180 900 180 540 0 180 0 900"
            />
          </svg>
          <span class="nav-logo-link-bold">Portfolio</span>
          <span class="nav-logo-link-thin"> Mathéo Galuba</span>
        </NuxtLink>
      </div>
      <div class="nav-menu">
        <ul
          id="nav-menu-list"
          class="nav-menu-list"
          :class="{ 'nav-active': navActive }"
        >
          <li class="nav-menu-list-element">
            <NuxtLink :to="localePath('/')">
              <span>
                {{ $t("nav.home") }}
              </span>
              <div />
            </NuxtLink>
          </li>
          <li class="nav-menu-list-element">
            <NuxtLink :to="localePath('/about')">
              <span>
                {{ $t("nav.about") }}
              </span>
              <div />
            </NuxtLink>
          </li>
          <li class="nav-menu-list-element">
            <NuxtLink :to="localePath('/project')">
              <span>
                {{ $t("nav.projects") }}
              </span>
              <div />
            </NuxtLink>
          </li>
          <li class="nav-menu-list-element">
            <NuxtLink :to="localePath('/contact')">
              <span>
                {{ $t("nav.contact") }}
              </span>
              <div />
            </NuxtLink>
          </li>

          <li
            v-for="l in availableLocales"
            :key="l.code"
            class="nav-lang-button"
          >
            <SwitchLocalePathLink :locale="l.code">
              {{ l.code.toUpperCase() }}
            </SwitchLocalePathLink>
          </li>
        </ul>

        <button
          class="nav-toggle"
          :class="{ open: navActive }"
          type="button"
          aria-label="Menu"
          aria-controls="nav-menu-list"
          :aria-expanded="navActive"
          @click="navActive = !navActive"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </div>
  </nav>
</template>

<style scoped lang="scss">
nav {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 50px;
  width: 100%;
  z-index: 4;
  position: fixed;
  color: #ffffff;

  &::before,
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    transition: opacity 0.3s var(--easing);
  }

  &::before {
    bottom: -40px;
    background-image: linear-gradient(#0c0816e0, #0c081600);
  }

  &::after {
    background-color: #0c0816b0;
    border-bottom: 1px solid #8251e940;
    backdrop-filter: blur(14px) saturate(1.4);
    opacity: 0;
  }

  &.glass {
    &::before {
      opacity: 0;
    }

    &::after {
      opacity: 1;
    }
  }

  .nav-container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    height: 100%;

    .nav-logo {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      height: 100%;

      .nav-logo-link {
        display: block;
        color: #ffffff;
        text-decoration: none;
        font-size: 1.4rem;
        font-family: "Fira Code", monospace;
        font-weight: 200;
        letter-spacing: 0.1rem;

        .nav-logo-svg {
          height: 1.2rem;
          margin-right: 10px;

          .cls-1 {
            fill: #ffffff;
            transition: all 0.2s var(--easing);
          }

          .cls-2 {
            fill: #b4b4b4;
            transition: all 0.2s var(--easing);
          }

          .cls-1:hover,
          .cls-2:hover {
            fill: #8251e9;
            transition: all 0.2s var(--easing);
          }
        }

        .nav-logo-link-bold {
          font-weight: 700;
        }
      }

      @media only screen and (max-width: 768px) {
        .nav-logo-link .nav-logo-link-thin {
          display: none;
        }
      }
    }

    .nav-menu {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      height: 100%;
      width: 50%;
      min-width: 375px;

      ul.nav-menu-list {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        margin: 0;
        padding: 0;
        height: 100%;
        width: 100%;
        list-style: none;

        li.nav-menu-list-element {
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          margin: 0;
          padding: 0;

          a {
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin: 0;
            padding: 0;
            text-decoration: none;
            height: 100%;
            transition: all var(--easing) 0.5s;

            &.router-link-active {
              > span {
                color: var(--link-color);
              }

              > div {
                clip-path: inset(0);
              }
            }

            span {
              text-align: center;
              font-family: "Fira Code", monospace;
              font-weight: 500;
              font-size: 1.2rem;
              color: #ffffff;
              transition: color var(--easing) 0.25s;
            }

            div {
              height: 2px;
              width: 100%;
              position: absolute;
              bottom: 8px;
              border-radius: 1px;
              background-image: var(--accent-gradient);
              background-attachment: fixed;
              margin: 0;
              padding: 0;
              clip-path: inset(0 100% 0 0);
              transition: clip-path var(--easing) 0.25s;
            }

            &:hover {
              > a {
                color: #8251e9;
              }

              > div {
                clip-path: inset(0);
              }
            }
          }
        }
      }

      .nav-toggle {
        display: none;
        position: relative;
        flex-shrink: 0;
        width: 44px;
        height: 44px;
        margin-right: -8px;
        padding: 0;
        border: none;
        background: none;
        cursor: pointer;

        span {
          position: absolute;
          top: calc(50% - 1.5px);
          left: 8px;
          width: 28px;
          height: 3px;
          border-radius: 2px;
          background-color: #ffffff;
          transition:
            rotate 0.2s var(--easing),
            scale 0.2s var(--easing) 0.15s,
            translate 0.2s var(--easing) 0.15s,
            background-color 0.3s var(--easing);

          &:first-child {
            translate: 0 -9px;
          }

          &:last-child {
            translate: 0 9px;
          }
        }

        &.open span {
          translate: 0 0;
          background-color: var(--secondary-color);
          transition:
            translate 0.2s var(--easing),
            scale 0.2s var(--easing),
            rotate 0.4s cubic-bezier(0.34, 1.7, 0.64, 1) 0.15s,
            background-color 0.3s var(--easing);

          &:first-child {
            rotate: 45deg;
          }

          &:nth-child(2) {
            scale: 0 1;
          }

          &:last-child {
            rotate: -45deg;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          span,
          &.open span {
            transition: none;
          }
        }
      }
    }
  }

  .nav-backdrop {
    display: none;
  }

  li.nav-lang-button {
    position: absolute;
    right: 20px;
    height: 20px;
    a {
      font-size: 0.75rem;
      font-family: "Fira Code", monospace;
      color: var(--text-color);
      font-weight: 500;
      text-decoration: none;
    }
  }

  @media only screen and (max-width: 1024px) {
    .nav-menu {
      width: fit-content !important;
      min-width: 0 !important;

      ul.nav-menu-list {
        margin: 0;
        background-color: #0c0816e6;
        border-left: 1px solid #8251e940;
        backdrop-filter: blur(14px);
        position: absolute;
        right: 0;
        top: 50px;
        width: min(70vw, 320px) !important;
        height: calc(100vh - 50px) !important;
        height: calc(100dvh - 50px) !important;
        flex-direction: column !important;
        justify-content: flex-start !important;
        align-items: center !important;
        padding: 1rem 0 0;
        visibility: hidden;
        transform: translateX(100%);
        transition: transform 0.3s var(--easing), visibility 0.3s;

        &.nav-active {
          visibility: visible;
          transform: none;
        }

        li.nav-menu-list-element {
          height: 60px !important;
          width: 100%;

          a {
            height: 100%;
            width: 100%;

            span {
              font-size: 1.5rem;
            }

            div {
              display: none;
            }
          }
        }
      }

      .nav-toggle {
        display: block !important;
      }
    }

    .nav-backdrop {
      display: block;
      position: fixed;
      inset: 50px 0 0;
      background-color: #0c081680;
      backdrop-filter: blur(6px);
      opacity: 0;
      visibility: hidden;
      touch-action: none;
      transition: opacity 0.3s var(--easing), visibility 0.3s;

      &.shown {
        opacity: 1;
        visibility: visible;
      }
    }

    li.nav-lang-button {
      position: relative;
      right: 0;
      height: auto;
      margin-top: auto;
      margin-bottom: 12px;

      a {
        display: block;
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
      }
    }
  }
}
</style>
