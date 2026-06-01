<template>
  <div class="page-layout">
    <Navigation />
    <div class="page-body">
      <DashboardSidebar />
      <main class="page-content">
        <!-- Page header -->
        <div class="content-header">
          <div>
            <h1 class="page-title">User Management</h1>
            <p class="page-subtitle">Manage registered accounts and access levels</p>
          </div>
          <PopupCompV3 @user-created="refreshTable" />
        </div>

        <!-- Table card -->
        <div class="table-card">
          <UserTable ref="userTable" />
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import Navigation from "./Navigation.vue";
import DashboardSidebar from "@/components/DashboardSidebar.vue";
import UserTable from "@/components/UserTable.vue";
import PopupCompV3 from "@/components/PopupCompV3.vue";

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

  components: { Navigation, DashboardSidebar, UserTable, PopupCompV3 },

  methods: {
    refreshTable() {
      this.$refs.userTable?.fetchUsers();
    },
  },
};
</script>

<style scoped>
.page-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f1f5f9;
  overflow: hidden;
}

.page-body {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  padding: 28px 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.content-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.page-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 0.85rem;
  color: #64748b;
  margin: 0;
}

.table-card {
  background: #ffffff;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}
</style>
