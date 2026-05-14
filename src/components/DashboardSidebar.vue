<template>
  <nav class="app-sidebar">
    <div class="sidebar-inner">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ 'nav-item--active': $route.path === item.to }"
      >
        <v-icon :icon="item.icon" size="18" class="nav-icon" />
        <span class="nav-label">{{ item.label }}</span>
        <div v-if="$route.path === item.to" class="nav-indicator" />
      </RouterLink>
    </div>
  </nav>
</template>

<script>
export default {
  data() {
    return {
      navItems: [
        { to: "/dashboard", icon: "mdi-map-outline", label: "Map" },
        { to: "/user", icon: "mdi-account-group-outline", label: "Users" },
        { to: "/layers", icon: "mdi-layers-triple-outline", label: "Layers" },
      ],
    };
  },
};
</script>

<style scoped>
.app-sidebar {
  width: 72px;
  background: #0f2447;
  height: calc(100vh - 60px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
}

.sidebar-inner {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding: 0 8px;
}

.nav-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px 6px;
  border-radius: 10px;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.45);
  transition: background 0.2s, color 0.2s;
  cursor: pointer;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.07);
  color: rgba(255, 255, 255, 0.85);
}

.nav-item--active {
  background: rgba(24, 103, 192, 0.25);
  color: #5CBBF6;
}

.nav-item--active .nav-icon {
  color: #5CBBF6;
}

.nav-label {
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  line-height: 1;
}

.nav-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 24px;
  background: #1867C0;
  border-radius: 0 3px 3px 0;
}
</style>
