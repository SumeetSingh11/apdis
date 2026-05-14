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
            class="text-start ma-0 pa-0"
            label="Administrative"
            color="primary"
            value="apAdmin"
            hide-details=""
            v-model="layers.APAdmin"
            @change="handlerAdmin"
          ></v-switch>
          <v-switch
            v-model="layers.mergedRiver"
            density="compact"
            class="text-start"
            label="River"
            color="secondary"
            value="mergedRiver"
            hide-details=""
            @change="handlerMergedRiver"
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
      layers: {
        APAdmin: true,
        mergedRiver: false,
      },
      selectedDistrict: "",
    };
  },

  methods: {
    handlerAdmin() {
      console.log("admin clicked: ");
      console.log("admin true: ", this.layers.APAdmin);
      if (this.layers.APAdmin === true) {
        this.layers.APAdmin = false;
        console.log("admin false: ", this.layers.APAdmin);
        this.removeAdminLayer();
      } else {
        this.layers.APAdmin = true;
        console.log("admin true: ", this.layers.APAdmin);
        this.addAdminLayer();
      }
    },

    handlerMergedRiver() {
      console.log("merged river clicked");
      console.log("merged river is false: ", this.layers.mergedRiver);
      if (this.layers.mergedRiver === false) {
        this.layers.mergedRiver = true;
        console.log("merged river is true: ", this.layers.mergedRiver);
        this.addMergedRiverLayer();
      } else {
        this.layers.mergedRiver = false;
        console.log("merged river is false: ", this.layers.mergedRiver);
        this.removeMergedRiverLayer();
      }
    },

    addAdminLayer() {
      const map = this.map;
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
    },

    removeAdminLayer() {
      const map = this.map;
      map.removeLayer("APAdmin");
      map.removeSource("APAdmin");
    },

    addMergedRiverLayer() {
      const map = this.map;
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
    },

    removeMergedRiverLayer() {
      const map = this.map;
      map.removeLayer("APRiver");
      map.removeSource("APRiver");
    },
  },

  mounted() {
    let accessToken = process.env.VUE_APP_MAP_TOKEN;
    mapboxgl.accessToken = accessToken;

    const map = new mapboxgl.Map({
      container: this.$refs.mapContainer,
      style: "mapbox://styles/mapbox/streets-v11",
      zoom: 7,
      center: [94.7278, 28.218],
    });

    map.addControl(new mapboxgl.NavigationControl());

    this.map = map;

    if (this.layers.APAdmin === true) {
      this.addAdminLayer();
    }

    if (this.layers.mergedRiver === true) {
      this.addMergedRiverLayer();
    }
  },
};
</script>
