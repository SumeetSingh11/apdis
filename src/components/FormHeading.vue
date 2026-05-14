<template>
  <div>
    <p>{{ formHeading }}</p>
  </div>
</template>

<script>
export default {
  props: {
    formHeading: {
      type: String,
      required: true,
    },
  },
};
</script>
