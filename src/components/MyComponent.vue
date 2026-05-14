<template>
  <div>
    <div v-if="propOne">
      <p class="text-h1">{{ propOne }}</p>
    </div>

    <div v-else-if="propTwo">
      <p class="text-body-2">{{ propTwo }}</p>
    </div>

    <div v-else>
      <p class="text-h1">{{ propThree }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    propOne: String,
    propTwo: String,
    propThree: String,
  },
};
</script>
