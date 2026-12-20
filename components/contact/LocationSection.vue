<script lang="ts" setup>
import { ref } from 'vue'
import { MapPin } from 'lucide-vue-next'
import { LIcon, LMap, LMarker, LTileLayer } from '@vue-leaflet/vue-leaflet'
import 'leaflet/dist/leaflet.css'

const center = ref({ lat: 45.78710146863226, lng: 3.0714223231138087 })
const zoom = ref(5)
const mapOptions = {
  scrollWheelZoom: false,
  dragging: !(import.meta.client && window.matchMedia('(pointer: coarse)').matches),
}

const centerHumanReadable = ref({
  lat: { dir: '', deg: 0, min: 0, sec: 0 },
  lng: { dir: '', deg: 0, min: 0, sec: 0 },
})

// Compute the center coordinates in the human readable format
centerHumanReadable.value = {
  lat: {
    dir: center.value.lat < 0 ? 'S' : 'N',
    deg: Math.floor(Math.abs(center.value.lat)),
    min: Math.floor((Math.abs(center.value.lat) - Math.floor(Math.abs(center.value.lat))) * 60),
    sec: ((Math.abs(center.value.lat) - Math.floor(Math.abs(center.value.lat))) * 3600 - Math.floor((Math.abs(center.value.lat) - Math.floor(Math.abs(center.value.lat))) * 60) * 60).toFixed(2),
  },
  lng: {
    dir: center.value.lng < 0 ? 'W' : 'E',
    deg: Math.floor(Math.abs(center.value.lng)),
    min: Math.floor((Math.abs(center.value.lng) - Math.floor(Math.abs(center.value.lng))) * 60),
    sec: ((Math.abs(center.value.lng) - Math.floor(Math.abs(center.value.lng))) * 3600 - Math.floor((Math.abs(center.value.lng) - Math.floor(Math.abs(center.value.lng))) * 60) * 60).toFixed(2),
  },
}
</script>

<template>
  <section
    id="location"
    class="fade-in"
  >
    <div class="container">
      <div class="section-title centered">
        <h2>
          <span class="section-title-number type-write">01.</span>
          <span class="type-write">{{ $t("contact.map.title") }}</span>
        </h2>
        <hr>
        <p class="section-title-subtitle type-write">
          {{ $t("contact.map.subtitle") }}
        </p>
      </div>
    </div>
    <div id="map-container">
      <LMap
        class="map"
        :zoom="zoom"
        :center="[center.lat, center.lng]"
        :use-global-leaflet="false"
        :options="mapOptions"
      >
        <LTileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&amp;copy; <a href=&quot;https://www.openstreetmap.org/copyright&quot;>OpenStreetMap</a> contributors"
          layer-type="base"
          name="OpenStreetMap"
        />
        <LMarker :lat-lng="[center.lat, center.lng]">
          <LIcon
            class-name="map-pin"
            :icon-size="[64, 64]"
            :icon-anchor="[32, 59]"
          >
            <MapPin :size="64">
              <defs>
                <linearGradient
                  id="map-pin-gradient"
                  x2="1"
                  y2="1"
                >
                  <stop stop-color="#8251e9" />
                  <stop
                    offset="1"
                    stop-color="#df7bf5"
                  />
                </linearGradient>
              </defs>
            </MapPin>
          </LIcon>
        </LMarker>
      </LMap>
      <div class="location-infos">
        <p class="location-infos-text">
          <span class="type-write">
            <b>{{ $t("contact.map.planet") }}</b>
          </span>
          <span class="colored"> C-137</span>
        </p>
        <p class="location-infos-text coordinates">
          {{ centerHumanReadable.lat.deg }}<span class="colored">°</span>
          {{ centerHumanReadable.lat.min }}<span class="colored">'</span>
          {{ centerHumanReadable.lat.sec
          }}<span class="colored">" {{ centerHumanReadable.lat.dir }}</span>
          <br>
          {{ centerHumanReadable.lng.deg }}<span class="colored">°</span>
          {{ centerHumanReadable.lng.min }}<span class="colored">'</span>
          {{ centerHumanReadable.lng.sec
          }}<span class="colored">" {{ centerHumanReadable.lng.dir }}</span>
        </p>
        <p class="location-infos-text">
          <b> {{ $t("contact.map.city") }} </b>, {{ $t("contact.map.region") }} <br>
          <span class="colored">
            {{ $t("contact.map.country") }}
          </span>
        </p>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
#location {
  :deep(.map-pin) {
    svg {
      fill: url("#map-pin-gradient");
      stroke: none;
      filter: drop-shadow(0 2px 3px #0c081680);
    }

    circle {
      fill: #ffffff;
    }
  }

  #map-container {
    position: relative;
    width: 100%;
    .map {
      height: 40rem !important;
      @media (max-width: 768px) {
        height: 22rem !important;
      }
    }
    .location-infos {
      font-family: "Fira Code", monospace;
      z-index: 401;
      position: absolute;
      right: 5%;
      top: 50%;
      transform: translateY(-50%);
      p.location-infos-text {
        display: block;
        width: fit-content;
        padding: 0 2px;
        font-size: 1.4rem;
        color: var(--text-color);
        background-color: #0c0816bf;
        &.coordinates {
          font-weight: 300;
        }
        span.colored {
          color: var(--secondary-color);
        }
      }
      @media (max-width: 768px) {
        position: static;
        transform: none;
        padding: 0.5rem 20px 0;
        p.location-infos-text {
          margin: 0.75rem 0 0;
          padding: 0;
          font-size: 1.1rem;
          background: none;
        }
      }
    }
  }
}
</style>
