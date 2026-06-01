<template>
  <header class="app-navbar">
    <!-- Brand -->
    <div class="navbar-brand">
      <div class="brand-logo-wrap">
        <img
          src="../../assets/logo.png"
          width="36"
          height="36"
          class="brand-logo"
          alt="APDIS Logo"
        />
      </div>
      <div class="brand-text">
        <span class="brand-name">APDIS</span>
        <span class="brand-sub">Arunachal Pradesh Drainage Information System</span>
      </div>
    </div>

    <!-- Center partner logos -->
    <div class="navbar-logos">
      <div class="partner-logo-wrap" title="G20 India">
        <img
          src="../../assets/images/g20.png"
          class="partner-logo partner-logo--square"
          alt="G20 India"
        />
      </div>
      <div class="logo-divider" />
      <div class="partner-logo-wrap" title="Azadi Ka Amrit Mahotsav">
        <img
          src="../../assets/Azadi-Ka-Amrit-Mahotsav-Logo.png"
          class="partner-logo partner-logo--wide"
          alt="Azadi Ka Amrit Mahotsav"
        />
      </div>
    </div>

    <!-- Right side -->
    <div class="navbar-right">
      <!-- Home link -->
      <RouterLink to="/" class="nav-home-btn" title="Go to Homepage">
        <v-icon icon="mdi-home-outline" size="18" />
        <span class="nav-home-label">Home</span>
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
        toast.info("Signed out successfully.");
        router.push("/login");
      }
    },
  },
};
</script>

<style scoped>
.app-navbar {
  height: 64px;
  background: linear-gradient(90deg, #0b1e3f 0%, #0f2447 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
  flex-shrink: 0;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
}

/* ── Brand ─────────────────────────────────────── */
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

/* White pill behind the logo so it's always visible */
.brand-logo-wrap {
  width: 42px;
  height: 42px;
  background: #ffffff;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3px;
  flex-shrink: 0;
  box-shadow: 0 0 0 1px rgba(255,255,255,0.15);
}

.brand-logo {
  border-radius: 6px;
  width: 36px;
  height: 36px;
  object-fit: contain;
  display: block;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1.05rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 2px;
  line-height: 1.1;
}

.brand-sub {
  font-size: 0.65rem;
  color: rgba(255, 255, 255, 0.55);
  letter-spacing: 0.3px;
  line-height: 1.3;
  max-width: 300px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ── Center partner logos ───────────────────────── */
.navbar-logos {
  display: flex;
  align-items: center;
  gap: 12px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}

.partner-logo-wrap {
  background: #ffffff;
  border-radius: 8px;
  padding: 4px 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 46px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.25);
}

.partner-logo {
  object-fit: contain;
  display: block;
}

.partner-logo--square {
  width: 38px;
  height: 38px;
}

.partner-logo--wide {
  width: 96px;
  height: 38px;
}

.logo-divider {
  width: 1px;
  height: 32px;
  background: rgba(255, 255, 255, 0.18);
}

/* ── Right side ─────────────────────────────────── */
.navbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

/* Home button */
.nav-home-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 500;
  transition: background 0.2s, color 0.2s;
  border: 1px solid rgba(255,255,255,0.1);
}

.nav-home-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border-color: rgba(255,255,255,0.2);
}

.nav-home-label {
  line-height: 1;
}

/* User trigger button */
.user-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 6px 12px 6px 8px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  color: white;
}

.user-trigger:hover {
  background: rgba(255, 255, 255, 0.13);
  border-color: rgba(255, 255, 255, 0.22);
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
  font-size: 0.67rem;
  color: rgba(255, 255, 255, 0.5);
  text-transform: capitalize;
  line-height: 1.2;
}

.chevron {
  color: rgba(255, 255, 255, 0.45);
  margin-left: 2px;
}

/* ── Dropdown menu ──────────────────────────────── */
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
