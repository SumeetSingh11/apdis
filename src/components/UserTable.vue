<template>
  <div>
    <!-- Toolbar -->
    <div class="table-toolbar">
      <div class="toolbar-left">
        <v-icon icon="mdi-account-group-outline" size="18" color="#1867C0" class="mr-2" />
        <span class="toolbar-title">Registered Users</span>
        <v-chip v-if="!loading && !error" size="x-small" color="primary" variant="tonal" class="ml-2">
          {{ usersData.length }}
        </v-chip>
      </div>
      <div class="toolbar-right">
        <div class="search-box">
          <v-icon icon="mdi-magnify" size="16" class="search-icon" />
          <input
            v-model="search"
            placeholder="Search users..."
            class="search-input"
          />
        </div>
        <v-btn
          icon="mdi-refresh"
          size="small"
          variant="text"
          color="primary"
          :loading="loading"
          @click="fetchUsers"
          title="Refresh"
        />
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="state-container">
      <v-progress-circular indeterminate color="primary" size="36" />
      <p class="state-text">Loading users...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="state-container">
      <v-icon icon="mdi-alert-circle-outline" size="40" color="error" />
      <p class="state-text">{{ error }}</p>
      <v-btn size="small" color="primary" variant="tonal" @click="fetchUsers">Retry</v-btn>
    </div>

    <!-- Empty -->
    <div v-else-if="filteredUsers.length === 0" class="state-container">
      <v-icon icon="mdi-account-off-outline" size="40" color="grey-lighten-1" />
      <p class="state-text">{{ search ? 'No users match your search.' : 'No users found.' }}</p>
    </div>

    <!-- Table -->
    <div v-else class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Joined</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(user, index) in filteredUsers" :key="user.email" class="table-row">
            <td class="td-num">{{ index + 1 }}</td>
            <td>
              <div class="user-cell">
                <div class="user-cell-avatar">{{ initials(user.name) }}</div>
                <span class="user-cell-name">{{ capitalize(user.name) }}</span>
              </div>
            </td>
            <td class="td-email">{{ user.email }}</td>
            <td class="td-phone">{{ user.phone ? '+91 ' + user.phone : '—' }}</td>
            <td class="td-dept">{{ user.department || '—' }}</td>
            <td>{{ capitalize(user.designation) }}</td>
            <td class="td-date">{{ formatDate(user.created_at) }}</td>
            <td>
              <span class="role-badge" :class="user.roles === 'admin' ? 'role-badge--admin' : 'role-badge--user'">
                <v-icon :icon="user.roles === 'admin' ? 'mdi-shield-crown-outline' : 'mdi-account-outline'" size="12" class="mr-1" />
                {{ capitalize(user.roles) }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { getAllUsers } from "@/services/api";
import { useToast } from "vue-toastification";
import "vue-toastification/dist/index.css";

export default {
  data() {
    return {
      usersData: [],
      loading: false,
      error: null,
      search: "",
    };
  },

  computed: {
    filteredUsers() {
      if (!this.search.trim()) return this.usersData;
      const q = this.search.toLowerCase();
      return this.usersData.filter(
        (u) =>
          u.name?.toLowerCase().includes(q) ||
          u.email?.toLowerCase().includes(q) ||
          u.department?.toLowerCase().includes(q) ||
          u.designation?.toLowerCase().includes(q)
      );
    },
  },

  methods: {
    capitalize(str) {
      if (!str) return "—";
      return str.charAt(0).toUpperCase() + str.slice(1);
    },

    initials(name) {
      if (!name) return "?";
      return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
    },

    formatDate(dateStr) {
      if (!dateStr) return "—";
      return new Date(dateStr).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    },

    async fetchUsers() {
      const toast = useToast();
      this.loading = true;
      this.error = null;
      try {
        const { data } = await getAllUsers();
        this.usersData = data.users || data.all_users || [];
      } catch (err) {
        const msg = err.response?.data?.message || "Failed to load users.";
        this.error = msg;
        toast.error(msg, { position: "top-right", timeout: 4000 });
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.fetchUsers();
  },
};
</script>

<style scoped>
/* Toolbar */
.table-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
  gap: 12px;
  flex-wrap: wrap;
}

.toolbar-left {
  display: flex;
  align-items: center;
}

.toolbar-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: #0f172a;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 10px;
  color: #94a3b8;
}

.search-input {
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  padding: 6px 12px 6px 32px;
  font-size: 0.82rem;
  color: #0f172a;
  background: #f8fafc;
  outline: none;
  width: 200px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.search-input:focus {
  border-color: #1867C0;
  box-shadow: 0 0 0 3px rgba(24, 103, 192, 0.1);
  background: #fff;
}

.search-input::placeholder { color: #94a3b8; }

/* States */
.state-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  gap: 12px;
}

.state-text {
  font-size: 0.88rem;
  color: #64748b;
  margin: 0;
}

/* Table */
.table-wrapper {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.84rem;
}

.data-table thead tr {
  background: #f8fafc;
  border-bottom: 2px solid #e2e8f0;
}

.data-table th {
  padding: 11px 16px;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.table-row {
  border-bottom: 1px solid #f1f5f9;
  transition: background 0.15s;
}

.table-row:hover {
  background: #f8fafc;
}

.data-table td {
  padding: 12px 16px;
  color: #334155;
  vertical-align: middle;
}

.td-num { color: #94a3b8; font-size: 0.78rem; width: 40px; }
.td-email { color: #475569; font-size: 0.82rem; }
.td-phone { color: #475569; white-space: nowrap; }
.td-dept { max-width: 180px; }
.td-date { white-space: nowrap; color: #64748b; font-size: 0.8rem; }

/* User cell */
.user-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-cell-avatar {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: linear-gradient(135deg, #1867C0, #5CBBF6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}

.user-cell-name {
  font-weight: 500;
  color: #0f172a;
}

/* Role badge */
.role-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.role-badge--admin {
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
}

.role-badge--user {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid #e2e8f0;
}
</style>
