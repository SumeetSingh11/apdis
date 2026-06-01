/**
 * plugins/index.js
 *
 * Automatically included in `./src/main.js`
 */

// Plugins
import vuetify from './vuetify'
import router from '../router'
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

const toastOptions = {
  transition: "Vue-Toastification__fade",
  maxToasts: 3,
  newestOnTop: true,
  position: "top-right",
  timeout: 3000,
  closeOnClick: true,
  pauseOnFocusLoss: false,
  pauseOnHover: false,
  draggable: false,
  hideProgressBar: true,
  closeButton: false,
  icon: true,
};

export function registerPlugins (app) {
  app
    .use(vuetify)
    .use(router)
    .use(Toast, toastOptions)
}
