<script lang="ts" setup>
import { ExternalLink } from 'lucide-vue-next'

defineProps({
  number: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <section id="formations">
    <div class="container">
      <div class="section-title fade-in">
        <h2>
          <span class="section-title-number">{{ number }}.</span>
          {{ $t("about.formation.title") }}
        </h2>
        <hr>
      </div>
      <ul class="formation-list">
        <li
          v-for="(num, i) in 6"
          :key="i"
          class="formation-item fade-in"
        >
          <div class="formation-item-timeline">
            <p class="formation-start-date">
              {{ $t(`about.formation.${num}.end`) }}
            </p>
            <span class="formation-start-date-separator" />
            <p class="formation-end-date">
              {{ $t(`about.formation.${num}.start`) }}
            </p>
          </div>
          <div class="formatioon-item-content">
            <h3 class="formation-title">
              {{ $t(`about.formation.${num}.title`) }}
            </h3>
            <p class="formation-school">
              {{ $t(`about.formation.${num}.school`) }}
            </p>
            <div class="formation-description">
              <p>
                <br>
                <b>Skills acquired:</b>
              </p>
              <ul style="list-style: none;">
                <li
                  v-for="(skill, j) in $t(`about.formation.${num}.description`).split(';')"
                  :key="j"
                >
                  {{ skill }}
                </li>
              </ul>
            </div>
            <a
              class="formation-link"
              :href="$t(`about.formation.${num}.link`)"
              target="_blank"
            >
              {{ $t("about.formation.school-button") }}
              <ExternalLink size="16" />
            </a>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss" scoped>
ul.formation-list {
  list-style: none;
  padding: 0;
  margin-top: 3rem;
  li.formation-item {
    display: flex;
    flex-direction: row;
    justify-content: stretch;
    align-items: stretch;
    margin-bottom: 2rem;
    p,
    h3 {
      margin: 0.5rem 0;
    }
    .formation-item-timeline {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin-right: 1rem;
      p.formation-start-date,
      p.formation-end-date {
        margin: 0;
        color: var(--secondary-color);
      }
      span.formation-start-date-separator {
        width: 2px;
        flex: 1;
        background-color: var(--secondary-color);
      }
    }
    .formatioon-item-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      h3.formation-title {
        margin-top: 0;
      }
      p.formation-description {
        color: var(--comment-color);
      }
      @media (max-width: 768px) {
        .formation-description {
          margin-bottom: 1rem;
          font-size: 0.9rem;
          line-height: 1.4;
          br {
            display: none;
          }
          ul {
            margin: 0;
            padding: 0;
          }
          li {
            margin-bottom: 0.4rem;
          }
        }
      }
      a svg.formation-link-vector {
        height: 1rem;
      }
    }
  }
}
</style>
