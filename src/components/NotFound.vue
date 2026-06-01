<template>
  <div>
    <Header />
    <!-- <Navigation /> -->
    <v-card elevation="0" height="250" >
      <div class="">
        <div class="text-center justify-center align-center">
          <p class=" text-h1">404</p>
        </div>
        <div class="text-center">
          <RouterLink to="/">
            <ButtonComp :data="'Go Back to Home'" />
          </RouterLink>
        </div>
      </div>
    </v-card>
    <!-- <h1>Page Not Found || 404!</h1> -->

    <Footer />
  </div>
</template>

<script>
import Navigation from "@/layouts/default/Navigation.vue";
import Header from "@/layouts/default/Header.vue";
import ButtonComp from "./ButtonComp.vue";
import Footer from "@/layouts/default/Footer.vue";
export default {
  components: {
    ButtonComp,
    Navigation,
    Header,
    Footer
  },
};
</script>



