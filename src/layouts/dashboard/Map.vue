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
            <!-- <v-btn prepend-icon="mdi-layers-triple" disabled="" >Layers</v-btn> -->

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
          ></v-switch>
          <v-switch
            v-model="mergedRiver"
            density="compact"
            class="text-start"
            label="River (line)"
            color="secondary"
            value="mergedRiver"
            hide-details=""
            @click="handlerMergedRiver"
          ></v-switch>
          <v-switch
            v-model="polyRiver"
            density="compact"
            class="text-start"
            label="River (polygon)"
            color="secondary"
            value="polyRiver"
            hide-details=""
          ></v-switch>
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
      APAdmin: true,
      polyRiver: false,
      mergedRiver: true,
      selectedDistrict: "",
    };
  },

  methods: {
    handlerAdmin() {
      console.log("admin clicked: ");
      console.log("admin true: ", thisAPAdmin);
      if (this.APAdmin === true) {
        this.APAdmin = false;
        console.log("admin false: ", this.APAdmin);
      }
    },

    handlerMergedRiver() {
      alert("merged river clicked");
      if (this.mergedRiver === false) {
        this.mergedRiver = true;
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

    if (this.APAdmin === true) {
      map.on("load", () => {
        map.addSource("APAdmin", {
          type: "vector",
          url: `mapbox://h-a-s-e-m.2rhf6ijs`,
        });

        map.addLayer({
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
      });
    } else {
      console.log("no admin layer");
    }

    if (this.polyRiver === false) {
      map.on("load", () => {
        map.addSource("polyRiver", {
          type: "vector",
          url: `mapbox://h-a-s-e-m.87m54asr`,
        });

        map.addLayer({
          id: "polyRiver",
          type: "fill",
          source: "polyRiver",
          "source-layer": "AR_POLY_River-87tjgw",
          paint: {
            "fill-color": "blue",
          },
        });
      });
    }

    if (this.mergedRiver === false) {
      map.on("load", () => {
        map.addSource("APRiver", {
          type: "vector",
          url: `mapbox://h-a-s-e-m.9fxaxjss`,
        });

        map.addLayer({
          id: "APRiver",
          type: "line",
          source: "APRiver",
          "source-layer": "AP_attribute_reduced-d208ym",

          paint: {
            "line-color": "green",
            "line-width": 2,
          },
        });
      });
    } else {
      console.log("no river map");
    }

    this.map = map;
  },

  watch: {
    APAdmin(newValue) {
      if (newValue === false) {
        this.map.removeLayer("APAdmin");
      } else {
        // If APAdmin becomes true again, add the layer back
        this.map.on("load", () => {
          this.map.addSource("APAdmin", {
            type: "vector",
            url: `mapbox://h-a-s-e-m.2rhf6ijs`,
          });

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
        });
      }
    },

    mergedRiver(newValue) {
      if (newValue === true) {
      }
    },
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
