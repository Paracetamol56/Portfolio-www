<script lang="ts" setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: false,
    default: '',
  },
  fullHeight: {
    type: Boolean,
    default: false,
  },
})

const header: Ref<HTMLElement | null> = ref(null)
const titles: Ref<HTMLElement | null> = ref(null)

function scrollToMain() {
  window.scrollTo(0, header.value?.offsetHeight ?? window.innerHeight)
}

// Header paralax
function updateParalax() {
  if (titles.value) {
    titles.value.style.transform = `translateY(${window.scrollY / 3}px)`
  }
}

onMounted(() => {
  window.addEventListener('scroll', updateParalax, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateParalax)
})
</script>

<template>
  <header
    ref="header"
    :class="{ 'full-height': fullHeight }"
  >
    <HeaderBackground />

    <div
      id="titles"
      ref="titles"
      class="titles"
    >
      <h1
        key="title"
        class="fillTextWithgradient type-write"
      >
        {{ title }}
      </h1>
      <h2
        key="subtitle"
        class="fillTextWithgradient type-write"
      >
        {{ subtitle }}
      </h2>
      <div
        v-if="$slots.default"
        class="titles-extra"
      >
        <slot />
      </div>
    </div>

    <div
      v-if="fullHeight"
      class="downButton"
      @click="scrollToMain()"
    >
      {{ $t("see-more") }}<br>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="24"
        height="24"
      >
        <path
          fill-rule="evenodd"
          d="M5.22 8.72a.75.75 0 000 1.06l6.25 6.25a.75.75 0 001.06 0l6.25-6.25a.75.75 0 00-1.06-1.06L12 14.44 6.28 8.72a.75.75 0 00-1.06 0z"
        />
      </svg>
    </div>
  </header>
</template>

<style scoped lang="scss">
header {
  background-color: var(--background-color);
  min-height: max(45vh, 320px);
  padding: 90px 0 40px;
  width: 100%;
  position: relative;
  z-index: 1;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;

  &.full-height {
    height: 100vh;
    height: 100svh;
    max-height: 1600px;
    padding: 0;

    div.titles h2 {
      font-size: 1.5rem;

      @media (max-width: 768px), (max-height: 500px) {
        font-size: 1.1rem;
      }
    }
  }

  div.titles {
    width: fit-content;
    z-index: 2;
    margin: auto 1rem;
    text-align: center;
    pointer-events: none;
    position: relative;
    font-family: "Fira Code", monospace;
    font-weight: 300;

    &::before {
      content: "";
      position: absolute;
      inset: -60% -20%;
      z-index: -1;
      background: radial-gradient(closest-side, #0c0816d0, #0c081600);
    }

    h1 {
      font-size: 4rem;
      margin: 0;

      @media (max-width: 768px) {
        font-size: clamp(2rem, 10.5vw, 2.5rem);
      }

      @media (max-height: 500px) {
        font-size: 2.5rem;
      }
    }

    h2 {
      font-size: 2.5rem;
      margin-top: 10px;
      margin-bottom: 0;

      @media (max-width: 768px), (max-height: 500px) {
        font-size: 1.5rem;
      }
    }

    div.titles-extra {
      margin-top: 1.5rem;
      color: var(--text-color);
      pointer-events: auto;
    }
  }

  div.downButton {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translate(-50%, 0);
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
    text-decoration: none;
    font-family: "Fira Code", monospace;
    color: #ffffff;
    fill: #ffffff;
    font-size: 1.5rem;
    line-height: 1.2;
    padding: 0.5rem 1rem;
    font-weight: 500;
    transition: transform 0.5s var(--easing);

    svg {
      width: 2.5rem;
      height: 2.5rem;
    }

    @media (max-height: 500px) {
      bottom: 0;
      font-size: 1.1rem;

      svg {
        width: 1.75rem;
        height: 1.75rem;
      }
    }

    &:hover {
      transform: translate(-50%, 5px);
      transition: transform 0.2s var(--easing);
    }
  }
}
</style>
