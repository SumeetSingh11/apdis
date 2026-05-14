/** * Vue component that displays a map using Mapbox GL JS library. * Includes a
sidebar, a map container, a dropdown menu, and toggle switches to control the
display of different map layers. */
<template>
  <div class="d-flex w-100 bg-dashboardBgColor" style="height: 89vh">
    <!-- dashboard side bar container  -->
    <div>
      <DashboardSidebar />
    </div>

    <!-- map container  -->
    <div ref="mapContainer" class="map-container rounded-lg ml-4"></div>
    <div class="custom-district-dropdown-style">
      <div class="bg-dashboardBgColor rounded d-flex mx-2 my-2">
        <!-- district dropdown  -->
        <DistDropDownComp class="my-2 text-white" />
      </div>
    </div>

    <!-- toggle layer container  -->
    <div class="custom-layers-style">
      <div class="mt-2">
        <div class="ml-5">
          <DashboardButton
            :btnPrependIcon="'mdi-layers-triple'"
            :btnName="'Layers'"
          />
        </div>
        <div class="ml-2 mt-1">
          <v-switch
            density="compact"
            label="Administrative"
            color="primary"
            value="apAdmin"
            hide-details=""
            v-model="APAdmin"
            @click="handlerAdmin"
          >
          </v-switch>
          <v-switch
            v-model="polyRiver"
            density="compact"
            class="text-start"
            label="River (polygon)"
            color="secondary"
            value="polyRiver"
            @click="handlerRiver"
            hide-details=""
          >
          </v-switch>
          <v-switch
            v-model="riverBasin"
            density="compact"
            class="text-start"
            label="River Basin"
            color="secondary"
            value="riverBasin"
            @click="handlerRiverBasin"
            hide-details=""
          >
          </v-switch>
          <v-switch
            v-model="dem"
            density="compact"
            class="text-start"
            label="DEM"
            color="secondary"
            value="dem"
            @click="handlerDEM"
            hide-details=""
          >
          </v-switch>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import DistDropDownComp from "@/components/DistDropDownComp.vue";
import DashboardSidebar from "@/components/DashboardSidebar.vue";
import DashboardButton from "@/components/DashboardButton.vue";
import IconComp from "@/components/IconComp.vue";

import { useToast } from "vue-toast-notification";
import "vue-toast-notification/dist/theme-sugar.css";

export default {
  components: {
    DistDropDownComp,
    DashboardSidebar,
    DashboardButton,
    IconComp,
  },

  data() {
    return {
      map: null,
      APAdmin: false,
      polyRiver: false,
      riverBasin: false,
      dem: true,
      selectedDistrict: "",
    };
  },

  methods: {
    async handlerDEM() {
      if (this.dem) {
        map.on("load", () => {
          map.addSource("dem-source", {
            type: "raster",
            url: "https://studio.mapbox.com/tilesets/h-a-s-e-m.c1lqgjwl",
            tileSize: 256,
          });

          map.addLayer({
            id: "dem",
            type: "raster",
            source: "dem-source",
            paint: {
              "raster-opacity": 0.5, 
            },
          });
        });
      } else {
        console.log("No DEM layer");
      }
    },
    async handlerAdmin() {
      try {
        if (this.APAdmin) {
          if (!this.map.getSource("APAdmin")) {
            this.map.addSource("APAdmin", {
              type: "vector",
              url: `mapbox://h-a-s-e-m.2rhf6ijs`,
            });
          }

          if (!this.map.getLayer("APAdmin")) {
            this.map.addLayer({
              id: "APAdmin",
              type: "line",
              source: "APAdmin",
              "source-layer": "State_Boundaries-1dhh86",
              paint: {
                "line-color": "black",
                "line-opacity": 1,
                "line-width": 1.5,
              },
            });
            console.log("APAdmin layer added");
          } else {
            console.log("APAdmin layer already added");
          }
        } else {
          // Remove the layer and source if the switch is turned off
          if (this.map.getLayer("APAdmin")) {
            this.map.removeLayer("APAdmin");
          }
          if (this.map.getSource("APAdmin")) {
            this.map.removeSource("APAdmin");
          }
          // console.log("APAdmin layer removed");
        }
      } catch (error) {
        // console.error("admin handler ERROR:", error);
      }
    },

    async handlerRiver() {
      try {
        if (this.polyRiver) {
          if (!this.map.getSource("polyRiver")) {
            this.map.addSource("polyRiver", {
              type: "vector",
              url: `mapbox://h-a-s-e-m.87m54asr`,
            });
          }

          if (!this.map.getLayer("polyRiver")) {
            this.map.addLayer({
              id: "polyRiver",
              type: "fill",
              source: "polyRiver",
              "source-layer": "AR_POLY_River-87tjgw",
              paint: {
                "fill-color": "blue",
              },
            });
            console.log("Poly River layer added");
          } else {
            console.log("Poly River layer already added");
          }
        } else {
          // Remove the layer and source if the switch is turned off
          if (this.map.getLayer("polyRiver")) {
            this.map.removeLayer("polyRiver");
          }
          if (this.map.getSource("polyRiver")) {
            this.map.removeSource("polyRiver");
          }
          console.log("Poly River layer removed");
        }
      } catch (error) {
        console.error("Error in handlerRiver:", error);
      }
    },

    async handlerRiverBasin() {
      try {
        if (this.riverBasin) {
          // Check if the source exists, and add it if not
          if (!this.map.getSource("riverBasin")) {
            this.map.addSource("riverBasin", {
              type: "vector",
              url: `mapbox://h-a-s-e-m.dv71lz3o`,
            });
          }

          // Check if the layer exists, and add it if not
          if (!this.map.getLayer("riverBasin-fill")) {
            this.map.addLayer({
              id: "riverBasin-fill",
              type: "fill",
              source: "riverBasin",
              "source-layer": "basin-data-9vl6xn",
              paint: {
                "fill-color": "green",
                "fill-opacity": 0.5,
              },
            });

            this.map.addLayer({
              id: "riverBasin-line",
              type: "line",
              source: "riverBasin",
              "source-layer": "basin-data-9vl6xn",
              paint: {
                "line-color": "black",
                "line-width": 1.8,
              },
            });

            console.log("River Basin layers added");
          } else {
            console.log("River Basin layers already added");
          }
        } else {
          // Remove the layers and source if the switch is turned off
          if (this.map.getLayer("riverBasin-fill")) {
            this.map.removeLayer("riverBasin-fill");
          }
          if (this.map.getLayer("riverBasin-line")) {
            this.map.removeLayer("riverBasin-line");
          }
          if (this.map.getSource("riverBasin")) {
            this.map.removeSource("riverBasin");
          }
          console.log("River Basin layers removed");
        }

        const popup = new mapboxgl.Popup({
          closeButton: false,
          closeOnClick: false,
        });

        // Listen for click events on the map
        this.map.on("click", async (e) => {
          try {
            // Query the rendered features in the specified layer
            const features = await this.map.queryRenderedFeatures(e.point, {
              layers: ["riverBasin-fill"],
            });

            console.log(Math.random(), features);

            if (features.length > 0) {
              const popupData = features[0].properties;

              console.log("Popup Data for River Basin", popupData);

              // Build the popup content with specified key attributes
              const popupContent = `
                    <div style="color:black;"  >
                        <button id="close-popup"  style="float: right; color:black; cursor: pointer; border:1px solid grey; padding-left:1.5px; padding-right:1.5px; border-radius:3px; color:red">X</button>          
                        <strong style="color: black;">Basin Name:</strong> ${popupData.Basin_Name}<br>
                        <strong>OBJECTID:</strong> ${popupData.OBJECTID}<br>
                        <strong>Area:</strong> ${popupData.Shape_Area}<br>
                       
                    </div>
                `;

              // Set the popup content and coordinates
              popup.setLngLat(e.lngLat).setHTML(popupContent).addTo(this.map);

              // Attach a click event handler to the close button
              document
                .getElementById("close-popup")
                .addEventListener("click", (e) => {
                  console.log(e);
                  console.log("---", popup);
                  popup.remove(); // Close the popup
                });
            } else {
              // No features found at the clicked point
              console.log(
                Math.random(),
                "No attributes found for this point!!"
              );
            }
          } catch (error) {
            console.error("Error handling River Basin popup:", error);
          }
        });
      } catch (error) {
        console.log("error", error);
      }
    },
  },

  mounted() {
    let accessToken = process.env.VUE_APP_MAP_TOKEN;
    mapboxgl.accessToken = accessToken;

    try {
      const map = new mapboxgl.Map({
        container: this.$refs.mapContainer,
        style: "mapbox://styles/mapbox/streets-v11",
        zoom: 7,
        center: [94.7278, 28.218],
      });
      map.addControl(new mapboxgl.NavigationControl());
      this.map = map;
      this.handlerAdmin();
      this.handlerRiver();
    } catch (error) {
      console.error("Map initialization error:", error);
    }
  },

  watch: {
    // Watch for changes
    polyRiver: "handlerRiver",
    APAdmin: "handlerAdmin",
      riverBasin: "handlerRiverBasin",
    dem: "handlerDEM"
  },
};
</script>

<style>
.map-container {
  position: relative;
  height: auto;
  width: 100%;
}

.custom-layers-style {
  position: absolute;
  background: rgba(25, 38, 66, 0.4);
  border-radius: 12px;
  left: 81rem;
  top: 5.3rem;
  padding: 0 10px;
}

.custom-district-dropdown-style {
  position: absolute;
  background: rgba(25, 38, 66, 0.4);
  border-radius: 12px;
  border-radius: 12px;
  left: 64rem;
  bottom: 35.8rem;
}
</style>
