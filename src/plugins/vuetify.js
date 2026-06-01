/**
 * plugins/vuetify.js
 */

// @mdi/font is loaded asynchronously in main.js to keep it off the critical path
import "vuetify/styles";
import { createVuetify } from "vuetify";

export default createVuetify({
  theme: {
    themes: {
      light: {
        colors: {
          primary: "#1867C0",
          secondary: "#5CBBF6",
          // Dashboard
          dashboardBgColor: "#0f2447",
          dashboardBackgroundColor: "#0b1e3f",
          dashboardProfileBgColor: "#0b1e3f",
          dashboardButtonTextColor: "#ffffff",
          // Registration
          backgroundColorRegistration: "#1867C0",
          registrationIconColor: "#5CBBF6",
          // Table header
          backgroundColorUserInfoTableHeader: "#f8fafc",
        },
      },
    },
  },
});
