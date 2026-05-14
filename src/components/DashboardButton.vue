<template>
  <div class="text-start">
    <v-btn
      :class="{ active: isActive }"
      color="#192642"
      :prepend-icon="btnPrependIcon"
      :append-icon="btnAppendIcon"
      @click="toggleActive"
    >
      <!-- <template v-slot:prepend> -->
      <template>
        <v-icon color="primary"></v-icon>
      </template>
      {{ btnName }}
    </v-btn>
  </div>
</template>

<script>
export default {
  props: {
    btnName: {
      type: String,
      required: true,
    },

    btnPrependIcon: {
      type: String,
      required: false,
    },

    btnAppendIcon: {
      type: String,
      required: false,
    },
    isActive: {
      type: Boolean,
      required: false,
    },
  },

  methods: {
    toggleActive() {
      // console.log("Button clicked!");
      this.$emit("update:isActive", !this.isActive);
    },
  },
};
</script>

<style scoped>
.active {
  background-color: #4caf50; 
  color: white;
}
</style>
