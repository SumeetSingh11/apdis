// Plugins
import vue from "@vitejs/plugin-vue";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
import ViteFonts from "unplugin-fonts/vite";

// Utilities
import { defineConfig, loadEnv } from "vite";
import { fileURLToPath, URL } from "node:url";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      vue({
        template: {
          transformAssetUrls,
          compilerOptions: {
            // ErrorMessage is a vee-validate component, NOT a custom element
            isCustomElement: (tag) => ["v-data-table"].includes(tag),
          },
        },
      }),
      vuetify({
        autoImport: true,
        styles: {
          configFile: "src/styles/settings.scss",
        },
      }),
      ViteFonts({
        google: {
          families: [
            {
              name: "Roboto",
              // Only load the weights actually used — drops ~60 KB vs loading all 9
              styles: "wght@400;500;700",
            },
          ],
        },
      }),
    ],

    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
      extensions: [".js", ".json", ".jsx", ".mjs", ".ts", ".tsx", ".vue"],
    },

    build: {
      // Raise the warning threshold — mapbox-gl is intentionally large
      chunkSizeWarningLimit: 1500,
      rollupOptions: {
        output: {
          manualChunks: {
            // Mapbox is ~900 KB — isolate it so it can be cached independently
            "vendor-mapbox": ["mapbox-gl"],
            // Vuetify core
            "vendor-vuetify": ["vuetify"],
            // Validation library
            "vendor-veevalidate": ["vee-validate", "@vee-validate/rules", "yup"],
            // Axios + router
            "vendor-utils": ["axios", "vue-router"],
          },
        },
      },
    },

    server: {
      port: 3000,
      proxy: {
        // Proxy /api/* → backend (avoids cross-origin issues in dev)
        "/api": {
          target: (env.VITE_APP_API_URL || "http://localhost:5001").replace(/\/$/, ""),
          changeOrigin: true,
          rewrite: (path) => path,
        },
        // Proxy tile requests to the local tileserver
        "/tiles": {
          target: (env.VITE_TILESERVER_URL || "http://localhost:5000").replace(/\/$/, ""),
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/tiles/, ""),
        },
      },
    },
  };
});
