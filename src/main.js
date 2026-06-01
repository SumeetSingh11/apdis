/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App
 */

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Plugins
import { registerPlugins } from '@/plugins'

const app = createApp(App)

registerPlugins(app)

app.mount('#app')

// Remove the splash screen once Vue has mounted
if (typeof window.__removeSplash === 'function') {
  window.__removeSplash()
}

// Load the MDI icon font after the app is interactive — keeps it off the
// critical render path so the first paint is not blocked by a 200 KB CSS file.
import('@mdi/font/css/materialdesignicons.css')
