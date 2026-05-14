<template>
  <div class="text-h3">{{ myProps }}</div>

  <div>
    {{ myProps2 }}
  </div>
</template>

<script>
export default {
  props: {
    myProps: {
      type: String,
      required: false,
    },

    myProps2: {
      type: String,
      required: true,
    },
  },
};
</script>
