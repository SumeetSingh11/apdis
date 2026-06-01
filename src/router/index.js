import { createRouter, createWebHistory } from "vue-router";
import NotFound from "@/views/NotFound.vue";
import HomeView from "@/views/HomeView.vue";
import LoginView from "@/views/Login.vue";
import ForgotPasswordView from "@/views/ForgotPasswordView.vue";
import ChangePasswordView from "@/views/ChangePasswordView.vue";
import ResetPasswordView from "@/views/ResetPasswordView.vue";
import DEMMap from "@/layouts/dashboard/DEMMap.vue";
import PopupCompV2 from "@/components/PopuopCompV2.vue";
import PopupCompV3 from "@/components/PopupCompV3.vue";
import TestTable from "@/components/TableComp.vue";
import ToastTest from "@/components/ToastComp.vue";
import Dropdown from "@/components/TestComp.vue";

const routes = [
  // ─── Public routes ──────────────────────────────────────────────────────────
  {
    path: "/",
    name: "Home",
    component: HomeView,
    meta: { requiresAuth: false },
  },
  {
    path: "/login",
    name: "Login",
    component: LoginView,
    meta: { requiresAuth: false },
  },
  {
    path: "/forgot-password",
    name: "ForgotPassword",
    component: ForgotPasswordView,
    meta: { requiresAuth: false },
  },
  {
    path: "/change-password",
    name: "ChangePassword",
    component: ChangePasswordView,
    meta: { requiresAuth: true },
  },
  {
    path: "/reset-password",
    name: "ResetPassword",
    component: ResetPasswordView,
    meta: { requiresAuth: false },
  },
  // Handles email reset links: /reset-password/<token>
  {
    path: "/reset-password/:token",
    name: "ResetPasswordWithToken",
    component: ResetPasswordView,
    meta: { requiresAuth: false },
  },
  // Legacy redirect: /reset/<token> → store token and go to reset-password
  {
    path: "/reset/:token",
    beforeEnter: (to, from, next) => {
      localStorage.setItem("token", to.params.token);
      next({ name: "ResetPassword" });
    },
  },

  // ─── Protected routes ───────────────────────────────────────────────────────
  {
    path: "/dashboard",
    name: "Dashboard",
    component: () => import("@/layouts/dashboard/Default.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/user",
    name: "User",
    component: () => import("@/views/User.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/layers",
    name: "Layers",
    component: () => import("@/views/Layers.vue"),
    meta: { requiresAuth: true },
  },

  // ─── Dev / test routes ──────────────────────────────────────────────────────
  {
    path: "/dem",
    name: "DEM",
    component: DEMMap,
  },
  {
    path: "/test-table",
    name: "TestTable",
    component: TestTable,
  },
  {
    path: "/popup-comp-v3",
    name: "PopupCompV3",
    component: PopupCompV3,
  },
  {
    path: "/popup-comp-v2",
    name: "PopupCompV2",
    component: PopupCompV2,
  },
  {
    path: "/test-comp",
    name: "TestComp",
    component: Dropdown,
  },
  {
    path: "/toast-test",
    name: "ToastTest",
    component: ToastTest,
  },

  // ─── 404 ────────────────────────────────────────────────────────────────────
  {
    path: "/:catchAll(.*)",
    name: "NotFound",
    component: NotFound,
    meta: { requiresAuth: false },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// ─── Navigation guard ────────────────────────────────────────────────────────

function isAuthenticated() {
  const raw = localStorage.getItem("userData");
  if (!raw) return false;
  try {
    const { token } = JSON.parse(raw);
    return !!token;
  } catch (_) {
    return false;
  }
}

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return { name: "Login" };
  }
  // Redirect already-logged-in users away from login page
  if (to.name === "Login" && isAuthenticated()) {
    return { name: "Dashboard" };
  }
  return true;
});

export default router;
