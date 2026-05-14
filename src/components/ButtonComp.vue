<template>
  <div>
    <v-btn color="blue">{{ data }}</v-btn>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      type: String,
      required: true,
    },
  },
};
</script>
