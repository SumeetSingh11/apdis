<template>
  <div>
    <!-- Mapbox container -->
    <div ref="map" style="height: 100vh"></div>
    <div>
      <v-switch
        :model-value="true"
        v-model="dem"
        density="compact"
        class="text-start"
        label="DEM"
        color="secondary"
        value="dem"
        @change="handlerDEM"
        hide-details=""
      >
      </v-switch>
    </div>
  </div>
</template>

<script>
import mapboxgl from "mapbox-gl";

export default {
  data() {
    return {
      map: null,
      dem: true,
    };
  },
  methods: {
    async initializeMap() {
      let accessToken = import.meta.env.VITE_APP_MAP_TOKEN;
      mapboxgl.accessToken = accessToken;

      // Initialize the map
      this.map = new mapboxgl.Map({
        container: this.$refs.map,
        // style: "mapbox://styles/mapbox/streets-v11",
        zoom: 7,
        center: [94.7278, 28.218],
      });

      // Map Load event
      this.map.on("load", () => {
        // Handle DEM layer
        this.handlerDEM();
      });
      },
async handlerDEM() {
  if (this.dem) {
    this.map.addSource("dem-source", {
      type: "raster",
      url: `mapbox://h-a-s-e-m.c1lqgjwl`,
      tileSize: 256,
    });

    this.map.addLayer({
      id: "dem",
      type: "raster",
      source: "dem-source",
      paint: {
        //   "raster-opacity": 0.7, // Adjust opacity as needed
      },
    });
  } else {
    // Remove DEM layer if it exists
    this.removeDEMMapLayer("dem", "dem-source");
    console.log("No DEM layer");
  }
},

      
    // async handlerDEM() {
    //   if (!this.dem) {
    //     this.map.addSource("dem-source", {
    //       type: "raster",
    //       url: `mapbox://h-a-s-e-m.c1lqgjwl`,
    //       tileSize: 256,
    //     });

    //     this.map.addLayer({
    //       id: "dem",
    //       type: "raster",
    //       source: "dem-source",
    //       paint: {
    //         //   "raster-opacity": 0.7, // Adjust opacity as needed
    //       },
    //     });
    //   } else {
    //     // Remove DEM layer if it exists
    //     this.removeDEMMapLayer("dem", "dem-source");
    //     // this.removeDEMMapLayer("dem", "dem-source");
    //     console.log("No DEM layer");
    //   }
    //   },

      
    removeDEMMapLayer(layerId, sourceId) {
      try {
        if (this.map.getLayer(layerId)) {
          this.map.removeLayer(layerId);
          console.log(`${layerId} layer removed`);
        }
        if (this.map.getSource(sourceId)) {
          this.map.removeSource(sourceId);
          this.map.removeSource(sourceId);
        }
      } catch (error) {
        console.error(`Error removing layer ${layerId}:`, error);
      }
    },
  },
  mounted() {
    this.initializeMap();
  },
  watch: {
    dem: "handlerDEM",
  },
};
</script>
