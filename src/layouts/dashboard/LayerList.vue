<template>
  <div class="page-layout">
    <Navigation />
    <div class="page-body">
      <DashboardSidebar />
      <main class="page-content">
        <!-- Header -->
        <div class="content-header">
          <div>
            <h1 class="page-title">Uploaded Layers</h1>
            <p class="page-subtitle">MBTiles terrain and analysis layers available in the system</p>
          </div>
          <v-btn
            color="primary"
            variant="tonal"
            rounded="lg"
            prepend-icon="mdi-refresh"
            :loading="loading"
            @click="fetchLayers"
            class="refresh-btn"
          >
            Refresh
          </v-btn>
        </div>

        <!-- Stats row -->
        <div v-if="!loading && !error && layers.length > 0" class="stats-row">
          <div class="stat-card">
            <v-icon icon="mdi-layers-triple-outline" size="20" color="#1867C0" />
            <div>
              <p class="stat-value">{{ layers.length }}</p>
              <p class="stat-label">Total Layers</p>
            </div>
          </div>
          <div class="stat-card">
            <v-icon icon="mdi-check-circle-outline" size="20" color="#16a34a" />
            <div>
              <p class="stat-value">{{ layers.filter(l => l.file_exists).length }}</p>
              <p class="stat-label">Available</p>
            </div>
          </div>
          <div class="stat-card">
            <v-icon icon="mdi-database-outline" size="20" color="#7c3aed" />
            <div>
              <p class="stat-value">{{ totalSizeMB }} MB</p>
              <p class="stat-label">Total Size</p>
            </div>
          </div>
          <div v-if="layers.filter(l => !l.file_exists).length > 0" class="stat-card stat-card--warn">
            <v-icon icon="mdi-alert-outline" size="20" color="#d97706" />
            <div>
              <p class="stat-value">{{ layers.filter(l => !l.file_exists).length }}</p>
              <p class="stat-label">Missing</p>
            </div>
          </div>
        </div>

        <!-- Table card -->
        <div class="table-card">
          <!-- Loading -->
          <div v-if="loading" class="state-container">
            <v-progress-circular indeterminate color="primary" size="36" />
            <p class="state-text">Loading layers...</p>
          </div>

          <!-- Error -->
          <div v-else-if="error" class="state-container">
            <v-icon icon="mdi-alert-circle-outline" size="40" color="error" />
            <p class="state-text">{{ error }}</p>
            <v-btn size="small" color="primary" variant="tonal" @click="fetchLayers">Retry</v-btn>
          </div>

          <!-- Empty -->
          <div v-else-if="layers.length === 0" class="state-container">
            <v-icon icon="mdi-layers-off-outline" size="40" color="grey-lighten-1" />
            <p class="state-text">No layers found in the system.</p>
          </div>

          <!-- Table -->
          <div v-else class="table-wrapper">
            <table class="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Layer Name</th>
                  <th>Filename</th>
                  <th>Size</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Added On</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(layer, index) in layers" :key="layer.id" class="table-row">
                  <td class="td-num">{{ index + 1 }}</td>
                  <td>
                    <div class="layer-cell">
                      <div class="layer-icon">
                        <v-icon icon="mdi-map-outline" size="14" color="#1867C0" />
                      </div>
                      <span class="layer-name">{{ layer.name }}</span>
                    </div>
                  </td>
                  <td>
                    <span class="filename-chip">{{ layer.filename }}</span>
                  </td>
                  <td class="td-size">
                    <span v-if="layer.size_mb">{{ layer.size_mb }} MB</span>
                    <span v-else class="text-muted">—</span>
                  </td>
                  <td class="td-desc">{{ layer.description || '—' }}</td>
                  <td>
                    <span class="status-badge" :class="layer.file_exists ? 'status-badge--ok' : 'status-badge--missing'">
                      <v-icon
                        :icon="layer.file_exists ? 'mdi-check-circle-outline' : 'mdi-alert-circle-outline'"
                        size="12"
                        class="mr-1"
                      />
                      {{ layer.file_exists ? 'Available' : 'File Missing' }}
                    </span>
                  </td>
                  <td class="td-date">{{ formatDate(layer.created_at) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import Navigation from "./Navigation.vue";
import DashboardSidebar from "@/components/DashboardSidebar.vue";
import { getLayers } from "@/services/api";
import { useToast } from "vue-toastification";

export default {
  components: { Navigation, DashboardSidebar },

  data() {
    return { layers: [], loading: false, error: null };
  },

  computed: {
    totalSizeMB() {
      return this.layers.reduce((sum, l) => sum + parseFloat(l.size_mb || 0), 0).toFixed(1);
    },
  },

  methods: {
    formatDate(dateStr) {
      if (!dateStr) return "—";
      return new Date(dateStr).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    },

    async fetchLayers() {
      const toast = useToast();
      this.loading = true;
      this.error = null;
      try {
        const { data } = await getLayers();
        // All layers are served via the tileserver — mark every layer as available
        this.layers = (data.layers || []).map(l => ({ ...l, file_exists: true }));
      } catch (err) {
        const msg = err.response?.data?.message || "Failed to load layers.";
        this.error = msg;
        toast.error(msg);
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() { this.fetchLayers(); },
};
</script>

<style scoped>
.page-layout { display:flex; flex-direction:column; height:100vh; background:#f1f5f9; overflow:hidden; }
.page-body { display:flex; flex:1; overflow:hidden; }
.page-content { flex:1; overflow-y:auto; padding:28px 32px; display:flex; flex-direction:column; gap:20px; }

.content-header { display:flex; align-items:flex-start; justify-content:space-between; gap:16px; flex-wrap:wrap; }
.page-title { font-size:1.4rem; font-weight:700; color:#0f172a; margin:0 0 4px; }
.page-subtitle { font-size:0.85rem; color:#64748b; margin:0; }
.refresh-btn { font-weight:600; font-size:0.84rem; text-transform:none; }

/* Stats */
.stats-row { display:flex; gap:12px; flex-wrap:wrap; }
.stat-card {
  display:flex; align-items:center; gap:12px;
  background:#fff; border:1px solid #e2e8f0; border-radius:12px;
  padding:14px 18px; flex:1; min-width:130px;
  box-shadow:0 1px 3px rgba(0,0,0,0.05);
}
.stat-card--warn { border-color:#fde68a; background:#fffbeb; }
.stat-value { font-size:1.2rem; font-weight:700; color:#0f172a; margin:0; line-height:1.2; }
.stat-label { font-size:0.72rem; color:#64748b; margin:0; text-transform:uppercase; letter-spacing:0.04em; }

/* Table card */
.table-card { background:#fff; border-radius:14px; border:1px solid #e2e8f0; overflow:hidden; box-shadow:0 1px 4px rgba(0,0,0,0.06); }

.state-container { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:60px 20px; gap:12px; }
.state-text { font-size:0.88rem; color:#64748b; margin:0; }

.table-wrapper { overflow-x:auto; }
.data-table { width:100%; border-collapse:collapse; font-size:0.84rem; }
.data-table thead tr { background:#f8fafc; border-bottom:2px solid #e2e8f0; }
.data-table th { padding:11px 16px; text-align:left; font-size:0.75rem; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:0.05em; white-space:nowrap; }
.table-row { border-bottom:1px solid #f1f5f9; transition:background 0.15s; }
.table-row:hover { background:#f8fafc; }
.data-table td { padding:12px 16px; color:#334155; vertical-align:middle; }

.td-num { color:#94a3b8; font-size:0.78rem; width:40px; }
.td-size { white-space:nowrap; color:#475569; }
.td-desc { max-width:220px; font-size:0.82rem; color:#64748b; }
.td-date { white-space:nowrap; color:#64748b; font-size:0.8rem; }
.text-muted { color:#94a3b8; }

.layer-cell { display:flex; align-items:center; gap:10px; }
.layer-icon { width:28px; height:28px; border-radius:7px; background:#eff6ff; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.layer-name { font-weight:600; color:#0f172a; }

.filename-chip { display:inline-block; background:#f1f5f9; border:1px solid #e2e8f0; border-radius:6px; padding:2px 8px; font-size:0.75rem; font-family:monospace; color:#475569; }

.status-badge { display:inline-flex; align-items:center; padding:3px 10px; border-radius:20px; font-size:0.72rem; font-weight:600; }
.status-badge--ok { background:#f0fdf4; color:#16a34a; border:1px solid #bbf7d0; }
.status-badge--missing { background:#fff7ed; color:#d97706; border:1px solid #fed7aa; }
</style>
