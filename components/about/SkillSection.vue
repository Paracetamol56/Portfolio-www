<script lang="ts" setup>
import KeySkills from '~/components/about/KeySkills.vue'

defineProps({
  number: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section
    id="formations"
    ref="section"
  >
    <div class="container">
      <div class="section-title fade-in">
        <h2>
          <span class="section-title-number">{{ number }}.</span>
          {{ $t("about.skills.title") }}
        </h2>
        <hr>
      </div>
      <div class="skill-subsection">
        <h3 class="fillTextWithgradient fade-in">
          {{ $t("about.skills.keywords") }}
        </h3>
        <KeySkills />
      </div>
      <div class="skill-subsection">
        <h3 class="fillTextWithgradient fade-in">
          {{ $t("about.skills.technologies") }}
        </h3>

        <ul class="tech-list">
          <!-- C++ -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/cplusplus/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.1.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.1.description')" />
              <br>*/
            </p>
          </li>
          <!-- Rust -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/rust/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.2.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.2.description')" />
              <br>*/
            </p>
          </li>
          <!-- Go -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/go/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.3.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.3.description')" />
              <br>*/
            </p>
          </li>
          <!-- Python -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/python/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.4.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.4.description')" />
              <br>*/
            </p>
          </li>
          <!-- Git -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/git/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.5.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.5.description')" />
              <br>*/
            </p>
          </li>
          <!-- Unity -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/unity/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.6.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.6.description')" />
              <br>*/
            </p>
          </li>
          <!-- SQL -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/postgresql/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.7.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.7.description')" />
              <br>*/
            </p>
          </li>
          <!-- Firebase -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/mongodb/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.8.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.8.description')" />
              <br>*/
            </p>
          </li>
          <!-- Frontend -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/html5/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.9.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.9.description')" />
              <br>*/
            </p>
          </li>
          <!-- Backend -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/nodedotjs/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.10.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.10.description')" />
              <br>*/
            </p>
          </li>
          <!-- Docker -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/docker/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.11.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.11.description')" />
              <br>*/
            </p>
          </li>
          <!-- Terraform -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/terraform/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.12.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.12.description')" />
              <br>*/
            </p>
          </li>
          <!-- Ansible -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/ansible/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.13.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.13.description')" />
              <br>*/
            </p>
          </li>
          <!-- Blender -->
          <li class="tech-item fade-in">
            <img
              class="tech-item-icon"
              src="https://cdn.simpleicons.org/blender/f5f3fa"
              alt="-icon"
            >
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.14.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.14.description')" />
              <br>*/
            </p>
          </li>
          <!-- Adobe -->
          <li class="tech-item fade-in">
            <svg
              class="tech-item-icon"
              role="img"
              viewBox="0 0 24 24"
              fill="#f5f3fa"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Adobe</title>
              <path d="M13.966 22.624l-1.69-4.281H8.122l3.892-9.144 5.662 13.425zM8.884 1.376H0v21.248zm15.116 0h-8.884L24 22.624Z" />
            </svg>
            <p
              class="tech-item-name"
              v-html="$t('about.skills.technologies.15.name')"
            />
            <p class="tech-item-description">
              /*<br>
              <span v-html="$t('about.skills.technologies.15.description')" />
              <br>*/
            </p>
          </li>
        </ul>
      </div>
      <div class="skill-subsection">
        <h3 class="fillTextWithgradient fade-in">
          {{ $t("about.skills.languages") }}
        </h3>
        <ul class="lang-list">
          <li class="lang-item fade-in">
            <p class="lang-item-hello">
              {{ $t("about.skills.languages.1.hello") }}
            </p>
            <hr>
            <h4 class="lang-item-name">
              {{ $t("about.skills.languages.1.name") }}
            </h4>
            <p class="lang-item-level">
              // {{ $t("about.skills.languages.1.level") }}
            </p>
          </li>
          <li class="lang-item fade-in">
            <p class="lang-item-hello">
              {{ $t("about.skills.languages.2.hello") }}
            </p>
            <hr>
            <h4 class="lang-item-name">
              {{ $t("about.skills.languages.2.name") }}
            </h4>
            <p class="lang-item-level">
              // {{ $t("about.skills.languages.2.level") }}
            </p>
            <p class="lang-item-eu-level">
              // {{ $t("about.skills.languages.2.eu-level") }}
            </p>
          </li>
          <li class="lang-item fade-in">
            <p class="lang-item-hello">
              {{ $t("about.skills.languages.3.hello") }}
            </p>
            <hr>
            <h4 class="lang-item-name">
              {{ $t("about.skills.languages.3.name") }}
            </h4>
            <p class="lang-item-level">
              // {{ $t("about.skills.languages.3.level") }}
            </p>
            <p class="lang-item-eu-level">
              // {{ $t("about.skills.languages.3.eu-level") }}
            </p>
          </li>
        </ul>
      </div>
      <div class="skill-subsection">
        <h3 class="fillTextWithgradient fade-in">
          {{ $t("about.skills.resume") }}
        </h3>
        <div
          ref="resumeCard"
          class="resume-card"
        >
          <AboutResumeCard />
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
h3 {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
}

.skill-subsection {
  margin: 3rem 0;
}

ul.lang-list {
  list-style: none;
  width: 100%;
  padding: 0;
  margin: 1rem 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(350px, 100%), 1fr));
  grid-gap: 1rem;

  li.lang-item {
    margin: 0;

    p.lang-item-hello {
      margin: 0.5rem 0;
      font-size: 1.25rem;
      font-weight: 600;
    }

    hr {
      width: 100%;
      height: 2px;
      border: none;
      background-color: var(--secondary-color);
    }

    h4.lang-item-name {
      margin: 0.5rem 0;
    }

    p.lang-item-level {
      margin: 0;
      color: var(--comment-color);
    }

    p.lang-item-eu-level {
      margin: 0;
      color: var(--comment-color);
    }
  }
}

ul.tech-list {
  list-style: none;
  width: 100%;
  padding: 0;
  margin: 1rem 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(350px, 100%), 1fr));
  grid-gap: 2rem 1rem;

  @media (max-width: 768px) {
    grid-gap: 1.5rem;
  }

  li.tech-item {
    display: grid;
    grid-template-columns: 0fr 1fr;
    grid-template-rows: 0fr 0fr;
    gap: 0.5rem;
    grid-template-areas:
      "icon name"
      "icon description";

    .tech-item-icon {
      grid-area: icon;
      width: 60px;
      height: 60px;
      margin: auto;

      @media (max-width: 768px) {
        width: 40px;
        height: 40px;
        margin: 0.25rem 0.5rem 0 0;
      }
    }

    p.tech-item-name {
      grid-area: name;
      position: relative;
      width: fit-content;
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--text-color);
      margin: 0;

      &::before {
        content: "";
        position: absolute;
        height: 100%;
        left: -2px;
        right: -2px;
        z-index: -1;
        background-color: var(--primary-color);
        transform: scaleX(0%);
        transform-origin: right;
        transition: transform 0.25s var(--easing);
      }
    }

    p.tech-item-description {
      grid-area: description;
      font-size: 1rem;
      color: var(--comment-color);
      margin: 0;

      @media (max-width: 768px) {
        font-size: 0.9rem;
        line-height: 1.5;

        > br {
          display: none;
        }

        > span {
          margin: 0 0.5ch;
        }
      }
    }

    &:hover {
      .tech-item-name {
        &::before {
          transform: scaleX(100%);
          transform-origin: left;
        }
      }
    }
  }
}
</style>
