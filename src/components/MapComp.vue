<template>
  <div class="d-flex w-100 bg-dashboardBgColor" style="height: 89vh">
    <div ref="mapContainer" class="map-container rounded-lg ml-4"></div>
    <div class="custom-layers-style">
      <div class="mt-2">
        <div class="ml-2 mt-1">
          <v-switch
            density="compact"
            class="text-start ma-0 pa-0"
            label="Administrative"
            color="primary"
            value="apAdmin"
            hide-details=""
            v-model="layers.APAdmin"
            @click="handlerAdmin"
          ></v-switch>
          <v-switch
            v-model="layers.mergedRiver"
            density="compact"
            class="text-start"
            label="River"
            color="secondary"
            value="mergedRiver"
            hide-details=""
            @click="handlerMergedRiver"
          ></v-switch>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

export default {
  data() {
    return {
      map: null,
      layers: {
        APAdmin: true,
        mergedRiver: false,
      },
    };
  },

  methods: {
    handlerAdmin() {
      this.updateMapLayers();
    },

    handlerMergedRiver() {
      this.layers.mergedRiver = !this.layers.mergedRiver;
      this.updateMapLayers();
    },

    updateMapLayers() {
      const map = this.map;

      // Remove existing layers
      map.getStyle().layers.forEach((layer) => {
        if (layer.id !== "background") {
          map.removeLayer(layer.id);
        }
      });

      // Add layers based on switch state
      if (this.layers.APAdmin) {
        map.addLayer({
          id: "APAdmin",
          type: "line",
          source: {
            type: "vector",
            url: `mapbox://h-a-s-e-m.2rhf6ijs`,
          },
          "source-layer": "State_Boundaries-1dhh86",
          paint: {
            "line-color": "black",
            "line-opacity": 1,
            "line-width": 1.5,
          },
        });
      }

      if (this.layers.mergedRiver) {
        map.addLayer({
          id: "APRiver",
          type: "line",
          source: {
            type: "vector",
            url: `mapbox://h-a-s-e-m.9fxaxjss`,
          },
          "source-layer": "AP_attribute_reduced-d208ym",
          paint: {
            "line-color": "green",
            "line-width": 2,
          },
        });
      }
    },
  },

  mounted() {
    let accessToken = process.env.VUE_APP_MAP_TOKEN;
    accessToken = accessToken.replace(/^"(.+(?="$))"$/, "$1");
    mapboxgl.accessToken = accessToken;

    const map = new mapboxgl.Map({
      container: this.$refs.mapContainer,
      style: "mapbox://styles/mapbox/streets-v11",
      zoom: 7,
      center: [94.7278, 28.218],
    });

    map.addControl(new mapboxgl.NavigationControl());

    this.map = map;

    // Wait for the map to be fully loaded
    map.on("load", () => {
      // Initial map setup
      this.updateMapLayers();
    });
  },
};
</script>
