<template>
  <v-carousel cycle interval="3000" height="100vh" class="mb-8" id="home">
    <v-carousel-item
      :src="image1"
      cover
    ></v-carousel-item>

    <v-carousel-item
      :src="image2"
      cover
    ></v-carousel-item>

    <v-carousel-item
      :src="image3"
      cover
    ></v-carousel-item>
  </v-carousel>
</template>

<script>
import image1 from "@/assets/images/carouselsImage/carousel1.jpg"
import image2 from "@/assets/images/carouselsImage/carousel2.png"
import image3 from "@/assets/images/carouselsImage/carousel3.jpg"

export default {
  data:() => ({
    image1: image1,
    image2: image2,
    image3: image3,
  })
}
</script>