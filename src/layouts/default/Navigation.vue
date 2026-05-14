<template>
  <div class="fixed-navbar" style="background-color: #050a30; color: white">
    <div class="mr-16 pr-16 my-2">
      <div class="d-flex align-center justify-end mr-13">
        <div class="mr-7">
          <p class="on-hover" @click="scrollToSection('home')">Home</p>
        </div>
        <div class="mr-7">
          <p class="on-hover" @click="scrollToSection('about')">About</p>
        </div>
        <div class="mr-7">
          <p class="on-hover" @click="scrollToSection('features')">
            DIS Features
          </p>
        </div>
        <div class="mr-7">
          <p class="on-hover" @click="scrollToSection('dataLayers')">
            Data Layers
          </p>
        </div>
        <div class="mr-7">
          <p class="on-hover" @click="scrollToSection('contact')">Contact Us</p>
        </div>
        <div class="mr-4 justify-end">
          <p class="text-end">
            <router-link to="/login">
              <v-btn
                :style="{
                  backgroundColor: changeBackgroundColor
                    ? ' !important'
                    : '#fefefe',
                  color: changeBackgroundColor ? '#865858 !important' : 'black',
                }"
                variant="outlined"
              >
                Register / Login
              </v-btn>
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import router from '@/router';

export default {
  methods: {
    navigateTo(route) {
      this.$router.push(route);
    },
    scrollToSection(section) {
      const el = document.getElementById(section);

      if (el) {
        el.scrollIntoView({ behavior: "smooth"});
      }
    },

    handleScroll() {
      const header = document.getElementById("#header");
      const navbar = document.querySelector(".fixed-navbar");

      if (window.pageYOffset > header.offsetTop) {
        navbar.classList.add("sticky");
      } else {
        navbar.classList.remove("sticky");
      }
    },
  },
  data() {
    return {
      changeBackgroundColor: false,
    };
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
  },
  beforeUnmount() {
    let data = localStorage.getItem("userData");
      // console.log(data);
      if (data) {
        const userData = JSON.parse(data);
        this.token = userData.token; // Assign the token to the data property
        console.log(this.token); 

       router.push("/dashboard");
      } else {
        router.push("/login")
      }
    window.removeEventListener("scroll", this.handleScroll);
  },
};
</script>

<style scoped>

#section {
  scroll-margin: 20px;
}
.fixed-navbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #e7e6e1;
}
.fixed-navbar.sticky {
  position: fixed;
  width: 100%;
  font-weight: bold;
}

.on-hover:hover {
  color: #f3f3f3 !important;
  cursor: pointer;
  transform: scale(1.16);
  transition-duration: 0.3s;
}
</style>
