<i18n>
{
  "en": {
    "more": "See more"
  },
  "fr": {
    "more": "Voir plus"
  }
}
</i18n>

<template>
  <PhotoCard
    :src="travel.thumbnail"
    :date="travel.date"
    :number="travel.id"
    :title="travel.title"
    tabindex="0"
  >
    <p
      v-for="{ deg, min, sec, dir } in locationHumanReadable"
      :key="dir"
    >
      {{ deg }}<span>°</span> {{ min }}<span>'</span> {{ sec }}<span>" {{ dir }}</span>
    </p>
  </PhotoCard>
</template>

<script>
export default {
  name: 'TravelCard',
  props: {
    travel: {
      type: Object,
      required: true,
    },
  },
  data: function () {
    return {
      locationHumanReadable: {
        lat: {
          dir: '',
          deg: 0,
          min: 0,
          sec: 0,
        },
        lng: {
          dir: '',
          deg: 0,
          min: 0,
          sec: 0,
        },
      },
    }
  },
  mounted: function () {
    // Compute the center coordinates in the human readable format
    this.locationHumanReadable = {
      lat: {
        dir: this.travel.location.end[0] < 0 ? 'S' : 'N',
        deg: Math.floor(Math.abs(this.travel.location.end[0])),
        min: Math.floor(
          (Math.abs(this.travel.location.end[0]) - Math.floor(Math.abs(this.travel.location.end[0])))
          * 60,
        ),
        sec: (
          (Math.abs(this.travel.location.end[0]) - Math.floor(Math.abs(this.travel.location.end[0])))
          * 3600
          - Math.floor(
            (Math.abs(this.travel.location.end[0])
              - Math.floor(Math.abs(this.travel.location.end[0])))
            * 60,
          )
          * 60
        ).toFixed(2),
      },
      lng: {
        dir: this.travel.location.end[1] < 0 ? 'W' : 'E',
        deg: Math.floor(Math.abs(this.travel.location.end[1])),
        min: Math.floor(
          (Math.abs(this.travel.location.end[1]) - Math.floor(Math.abs(this.travel.location.end[1])))
          * 60,
        ),
        sec: (
          (Math.abs(this.travel.location.end[1]) - Math.floor(Math.abs(this.travel.location.end[1])))
          * 3600
          - Math.floor(
            (Math.abs(this.travel.location.end[1])
              - Math.floor(Math.abs(this.travel.location.end[1])))
            * 60,
          )
          * 60
        ).toFixed(2),
      },
    }
    this.updateFadeInElements()
  },
  methods: {
    updateFadeInElements: function () {
      const fadeInElements = document.getElementsByClassName('fade-in')
      // Enter in viewport observer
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

      // For each element
      for (let i = 0; i < fadeInElements.length; i++) {
        // If element is already in viewport
        if (
          fadeInElements[i].getBoundingClientRect().top < window.innerHeight
        ) {
          // Add class "appear"
          fadeInElements[i].classList.add('appear')
        }
        else {
          // Add observer
          observer.observe(fadeInElements[i])
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
p {
  margin: 0.5rem 0 0;
}

span {
  color: var(--secondary-color);
}
</style>
