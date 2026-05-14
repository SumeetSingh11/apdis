<template>
  <v-container  >
    <v-sheet rounded class="px-4 pb-2">
      <v-row sm="6" md="4" lg="3" xl="2">
        <v-col cols="6" class="mt-4">
          <v-row class="" v-for="(item, key) in featureList" :key="key">
            <v-col cols="12" v-if="item.id % 2 === 1">
              <v-sheet
                rounded
                elevation="1"
                color="#F4F9F9"
                :height="140"
                class="pa-4"
              >
                <h3 class="pb-2 font-weight-regular text-h5">
                  {{ item.title }}
                </h3>
                <p class="font-weight-light">
                  {{ item.description }}
                </p>
              </v-sheet>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="6" class="mt-4">
          <v-row class="" v-for="(item, key) in featureList" :key="key">
            <v-col cols="12" v-if="item.id % 2 === 0">
              <v-sheet
                rounded
                elevation="1"
                color="#F4F9F9"
                :height="140"
                class="pa-4"
              >
                <h3 class="pb-2 font-weight-regular text-h5">
                  {{ item.title }}
                </h3>
                <p class="font-weight-light">{{ item.description }}</p>
              </v-sheet>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-sheet>
  </v-container>
</template>

<script>
export default {
  props: {
    featureList: {
      type: Array,
      required: true,
    },
  },
};
</script>
