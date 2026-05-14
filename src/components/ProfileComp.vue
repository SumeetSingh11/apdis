<template>
  <!-- wrapper class  -->
  <v-card elevation="2" class="bg-dashboardProfileBgColor" >
    <div class="bg-dashboardProfileBgColor">
      <!-- profile main container  -->
      <div class="d-flex bg-dashboardProfileBgColor ">
        <!-- profile avatar container  -->
        <div>
          <v-avatar class="mt-1 bg-dashboardProfileBgColor">
            <IconComp :iconName="'mdi-account-circle-outline'" :iconColor="'#FFF'" :iconSize="'25px'" />
          </v-avatar>
        </div>

        <!-- user name, edit profile, and arrow down container  -->
        <div cols="8" sm="8">
          <!-- profile name container  -->
          <div >
            <p class="pt-4  pr-3 text-body-2s">{{ userName }}</p>
          </div>
        </div>
      </div>
    </div>
  </v-card>
</template>

<script>
import IconComp from "./IconComp.vue";

export default {
  components: { IconComp },
  data: () => ({
    userName: null,
  }),

  methods: {
    async getUserName() {
      const storedData = localStorage.getItem("userData");
      if (storedData) {
        const userData = JSON.parse(storedData);
        if (userData && userData.name) {
          this.userName = userData.name;
        } else {
          this.userName = "Your Name"
        }
      }
    }
  },

  mounted() {
    // Retrieve stored data from local storage
    const storedData = localStorage.getItem("userData");
    if (storedData) {
      const userData = JSON.parse(storedData);
      if (userData && userData.name) {
        this.userName = userData.name;
      }
    }
  },

  watch: {
    
  }
};
</script>

<style scoped></style>