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
              styles: "wght@100;300;400;500;700;900",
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

    server: {
      port: 3000,
      proxy: {
        // Proxy API calls to the Laravel backend during development
        "/api": {
          target: env.VITE_APP_API_URL || "http://localhost:8084",
          changeOrigin: true,
          rewrite: (path) => path,
        },
        // Proxy tile requests to the local tileserver
        "/tiles": {
          target: env.VITE_TILESERVER_URL || "http://localhost:5000",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/tiles/, ""),
        },
      },
    },
  };
});
