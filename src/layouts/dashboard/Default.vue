<template>
  <div class="dashboard-layout">
    <Navigation />
    <div class="dashboard-body">
      <DashboardSidebar />
      <MapV4 />
    </div>
  </div>
</template>

<script>
import Navigation from "./Navigation.vue";
import MapV4 from "./MapV4.vue";
import DashboardSidebar from "@/components/DashboardSidebar.vue";

export default {
  beforeRouteEnter(to, from, next) {
    const raw = localStorage.getItem("userData");
    if (raw) {
      try {
        const { token } = JSON.parse(raw);
        if (token) return next();
      } catch (_) { localStorage.removeItem("userData"); }
    }
    next({ name: "Login" });
  },
  components: { Navigation, MapV4, DashboardSidebar },
};
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.dashboard-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}
</style>
