<template>
  <div id="features" class="align-center d-flex pt-16 justify-center">
    <h3 class="text-h4 text-center" style="border-bottom: 2px solid red">
      Features of the System
    </h3>
  </div>
  <div>
    <FeaturesCardComp :featureList="featureList" />
  </div>
</template>

<script>
import FeaturesCardComp from "@/components/FeaturesCardComp.vue";

export default {
  components: {
    FeaturesCardComp,
  },
  data: () => ({
    featureList: [
      {
        id: 1,
        title: "Drainage Data Repository",
        description:
          "Centralized Drainage Information System, designed to house a wide range of data types, ensuring data integrity and easy access for users.",
      },
      {
        id: 2,
        title: "GIS Mapping",
        description:
          " Detailed GIS maps display the entire drainage network of Arunachal Pradesh, allowing users to explore the drainage infrastructure, rivers, and catchment areas.",
      },
      {
        id: 3,
        title: "Drainage Analysis Tools",
        description:
          "Advanced drainage analysis tools, including hydraulic modeling and catchment analysis, help assess flood risks, drainage capacity, and potential issues.",
      },
      {
        id: 4,
        title: "Proximity Analysis",
        description:
          "Analyze the proximity of drainage infrastructure to settlements, aiding in identifying areas at risk and planning for improved infrastructure.",
      },
      {
        id: 5,
        title: "Public Awareness Campaigns",
        description:
          "The platform can support public awareness campaigns about drainage, flood risks, and disaster preparedness, promoting community engagement and informed action.",
      },
      {
        id: 6,
        title: "Data Visualization",
        description:
          "Visualization of drainage layers, enabling users to monitor the current state of the drainage system at a glance.",
      },
    ],
  }),
};
</script>
