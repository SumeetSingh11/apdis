<template>
  <LayerList />
</template>

<script>
import LayerList from "@/layouts/dashboard/LayerList.vue";

export default {
  beforeRouteEnter(to, from, next) {
    const raw = localStorage.getItem("userData");
    if (raw) {
      try {
        const { token } = JSON.parse(raw);
        if (token) return next();
      } catch (_) {
        localStorage.removeItem("userData");
      }
    }
    next({ name: "Login" });
  },

  components: { LayerList },
};
</script>
