<template>
  <div class="mt-3" style="height: ; background-color: #0c134f">
    <router-link to="/dashboard" class="text-decoration-none">
      <div>
        <div class=" mt-2">
          <v-sheet
            class="abc d-flex py-2"
            elevation="2"
            width="220"
            rounded="pill"
          >
            <v-icon
              class="ml-4 align-center"
              color="blue"
              icon="mdi-view-dashboard-outline"
            >
            </v-icon>
            <ButtonComp :data="'Dashboard'" />
          </v-sheet>
        </div>
      </div>
    </router-link>

    <router-link to="/user" class="text-decoration-none">
      <div class="mt-2">
        <div class="d-flex">
          <div>
            <v-sheet
              class="abc d-flex py-2"
              elevation="2"
              width="220"
              rounded="pill"
              color="#5454C5"
            >
              <v-icon class="ml-4 pb-1" icon="mdi-account-group"> </v-icon>
              <p class="ml-4 font-weight-regular text-body-1 align-center">
                User
              </p>
            </v-sheet>
          </div>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script>
import ButtonComp from "@/components/ButtonComp.vue";
import { RouterLink } from "vue-router";

export default {
  components: {
    ButtonComp,
  },
};
</script>

<style scoped > 
.abc:hover {
  color: black;
  background-color: #fff;
}
</style>
