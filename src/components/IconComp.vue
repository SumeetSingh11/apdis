<template>
  <v-icon
    :class="iconStyle"
    :color="iconColor"
    :icon="iconName"
    :size="iconSize"
  ></v-icon>
</template>

<script>
export default {
  props: {
    iconName: {
      type: String,
      required: true,
    },

    iconColor: {
      type: String,
      required: true,
    },

    iconStyle: {
      type: String,
      required: false,
    },

    iconSize: {
      type: String,
      required: false,
    },
  },
};
</script>

<style scoped></style>
