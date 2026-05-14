<template>
  <v-row class="mt-16">
      <v-btn color="primary" @click="handler">
        Submit </v-btn>
  </v-row>
</template>

<script>
import { useToast } from "vue-toastification";
import "vue-toastification/dist/index.css";

export default {
  methods: {
    handler() {
      const toast = useToast();
      toast.info("Success Toast!", {
        position: "top-right",
        timeout: 3000,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        draggablePercent: 0.6,
        showCloseButtonOnHover: false,
        hideProgressBar: false,
        closeButton: "button",
        icon: true,
      });
    },
  },
};
</script>
