<template>
  <header class="app-navbar">
    <!-- Brand -->
    <div class="navbar-brand">
      <v-img
        src="../../assets/images/image.png"
        width="38"
        height="38"
        class="brand-logo"
      />
      <div class="brand-text">
        <span class="brand-name">APDIS</span>
        <span class="brand-sub">Arunachal Pradesh Drainage Information System</span>
      </div>
    </div>

    <!-- Right side -->
    <div class="navbar-right">
      <!-- Home link -->
      <RouterLink to="/" class="nav-home-btn" title="Go to Homepage">
        <v-icon icon="mdi-home-outline" size="18" />
      </RouterLink>

      <!-- User menu -->
      <v-menu
        open-on-click
        transition="slide-y-transition"
        :close-on-content-click="true"
        offset="8"
      >
        <template v-slot:activator="{ props }">
          <button class="user-trigger" v-bind="props">
            <div class="user-avatar">
              {{ initials }}
            </div>
            <div class="user-info d-none d-sm-block">
              <span class="user-name">{{ userName }}</span>
              <span class="user-role">{{ userRole }}</span>
            </div>
            <v-icon icon="mdi-chevron-down" size="16" class="chevron" />
          </button>
        </template>

        <v-card class="user-menu-card" elevation="8" rounded="xl" min-width="200">
          <div class="menu-header">
            <div class="menu-avatar">{{ initials }}</div>
            <div>
              <p class="menu-name">{{ userName }}</p>
              <p class="menu-email">{{ userEmail }}</p>
            </div>
          </div>
          <v-divider />
          <v-list density="compact" class="py-1">
            <v-list-item
              prepend-icon="mdi-lock-reset"
              title="Change Password"
              rounded="lg"
              class="menu-item"
              @click="$router.push('/change-password')"
            />
            <v-list-item
              prepend-icon="mdi-logout"
              title="Sign Out"
              rounded="lg"
              class="menu-item menu-item--danger"
              @click="logOut"
            />
          </v-list>
        </v-card>
      </v-menu>
    </div>
  </header>
</template>

<script>
import { logout } from "@/services/api";
import { useToast } from "vue-toastification";
import "vue-toastification/dist/index.css";
import { RouterLink } from "vue-router";
import router from "@/router";

export default {
  components: { RouterLink },

  data() {
    return {
      userName: "User",
      userEmail: "",
      userRole: "user",
      loggingOut: false,
    };
  },

  computed: {
    initials() {
      return this.userName
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    },
  },

  mounted() {
    const raw = localStorage.getItem("userData");
    if (raw) {
      try {
        const userData = JSON.parse(raw);
        this.userName = userData.name || userData.user?.name || "User";
        this.userEmail = userData.email || userData.user?.email || "";
        this.userRole = userData.roles || userData.user?.roles || "user";
      } catch (_) {}
    }
  },

  methods: {
    async logOut() {
      const toast = useToast();
      this.loggingOut = true;
      try {
        await logout();
      } catch (_) {}
      finally {
        localStorage.removeItem("userData");
        this.loggingOut = false;
        toast.info("Signed out successfully.", { position: "top-right", timeout: 2000 });
        router.push("/login");
      }
    },
  },
};
</script>

<style scoped>
.app-navbar {
  height: 60px;
  background: #0b1e3f;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
}

/* Brand */
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  border-radius: 8px;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 1.5px;
  line-height: 1.1;
}

.brand-sub {
  font-size: 0.68rem;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 0.3px;
  line-height: 1.2;
  max-width: 320px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Right side */
.navbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* User trigger button */
.user-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 6px 12px 6px 8px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  color: white;
}

.user-trigger:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.2);
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #1867C0, #5CBBF6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}

.user-info {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.user-name {
  font-size: 0.82rem;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.2;
}

.user-role {
  font-size: 0.68rem;
  color: rgba(255, 255, 255, 0.5);
  text-transform: capitalize;
  line-height: 1.2;
}

.chevron {
  color: rgba(255, 255, 255, 0.5);
  margin-left: 2px;
}

/* Home button */
.nav-home-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.55);
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}

.nav-home-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

/* Dropdown menu */
.user-menu-card {
  border: 1px solid #e2e8f0 !important;
  overflow: hidden;
}

.menu-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f8fafc;
}

.menu-avatar {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: linear-gradient(135deg, #1867C0, #5CBBF6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}

.menu-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
  line-height: 1.3;
}

.menu-email {
  font-size: 0.75rem;
  color: #64748b;
  margin: 0;
  line-height: 1.3;
}

.menu-item {
  font-size: 0.85rem !important;
  margin: 2px 6px;
}

.menu-item--danger :deep(.v-list-item-title) {
  color: #dc2626;
}

.menu-item--danger :deep(.v-icon) {
  color: #dc2626;
}
</style>
