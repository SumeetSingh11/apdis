<template>
  <v-container class="pt-16" id="dataLayers">
    <div class="align-center d-flex justify-center mb-8">
      <h2 style="border-bottom: 2px solid red" class="pb-2 text-h4">
        Data Layers
      </h2>
    </div>
    <v-sheet
      v-for="(item, key) in dataList"
      :key="key"
      :height="70"
      :max-width="'100%'"
      border
      rounded
      class="mb-5 mt-5 d-flex"
    >
      <div class="mr-4 ml-2 mt-1">
        <v-icon class="pt-1" color="red">{{ item.icon }}</v-icon>
        <!-- Render the icon dynamically -->
      </div>
      <div>
        <h3 class="mt-1 text-subtitle-1 font-weight-regular">
          {{ item.title }}
        </h3>
        <p class="text-subtitle-1 font-weight-light">{{ item.description }}</p>
      </div>
    </v-sheet>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    dataList: {
      list1: {
        title: "Drainage Arunachal Pradesh",
        description:
          "Information about the entire drainage network in Arunachal Pradesh, including rivers, streams, and their tributaries.",
        icon: "mdi-waves",
      },
      list2: {
        title: "Reservoirs",
        description:
          "Valuable for water resource management and understanding the distribution of water storage facilities.",
        icon: "mdi-water-circle",
      },
      list3: {
        title: "River Basin Boundaries",
        description:
          "Delineates the boundaries of river basins in Arunachal Pradesh, essential for managing water resources and environmental conservation.",
        icon: "mdi-hydro-power",
      },
      list4: {
        title: "Elevation DEM",
        description:
          "A detailed representation of the topography of Arunachal Pradesh, showing variations in elevation.",
        icon: "mdi-elevation-rise",
      },
      list5: {
        title: "Contour Lines",
        description:
          "Represent the elevation of the land in a two-dimensional format, aiding in visualizing terrain, landforms, and elevation changes.",
        icon: "mdi-vector-curve",
      },
      list6: {
        title: "Arunachal Pradesh Roads",
        description:
          "Information on the road network, including highways, major roads, and local roads in Arunachal Pradesh.",
        icon: "mdi-road-variant",
      },
      list7: {
        title: "Settlements",
        description:
          "Locations of settlements such as towns, villages, and cities within Arunachal Pradesh, providing insights into population distribution and urban development.",
        icon: "mdi-account-group",
      },
      list8: {
        title: "Administrative Boundary",
        description:
          "Outlines the administrative divisions within Arunachal Pradesh, including district and state boundaries.",
        icon: "mdi-border-radius",
      },
    },
  }),
};
</script>
