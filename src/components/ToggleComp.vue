<template>
  <div class="text-center">
    <v-switch color="blue" :label="toggleName" @click="toggleMethod">
    </v-switch>
  </div>
</template>

<script>
export default {
  data() {
    return {
      APAdmin: true,
      mergedRiver: false,
    };
  },
  props: {
    toggleName: {
      type: String,
      required: true,
    },

    toggleMethod: {
      type: Function,
      required: false,
    },
  },
};
</script>

<!-- <style>
.v-input__details {
  align-items: flex-end;
  display: flex;
  font-size: 0;
  font-weight: 400;
  grid-area: messages;
  letter-spacing: 0.0333333333em;
  line-height: normal;
  min-height: 0;
  padding-top: 0;
  overflow: hidden;
  justify-content: space-between;
}

.v-messages {
  flex: 1 1 auto;
  font-size: 0;
  min-height: 0;
  min-width: 0;
  position: relative;
}

.v-switch .v-selection-control {
  min-height: 0;
}

.v-switch .v-selection-control {
  min-height: 0;
}

.v-selection-control--density-default {
  --v-selection-control-size: 0;
}

.v-selection-control {
  /* align-items: center; */
  /* contain: layout; */
  display: flex;
  flex: 1 0;
  grid-area: control;
  position: relative;
  user-select: none;
}
</style> -->
