<template>
  <div class="auth-bg">
    <v-container class="d-flex justify-center align-center fill-height pa-4">
      <div class="auth-card">
        <!-- Left panel – branding -->
        <div class="auth-brand d-none d-md-flex">
          <div class="brand-content">
            <v-img src="../../assets/images/image.png" width="80" class="mb-6 brand-logo" />
            <h1 class="brand-title">APDIS</h1>
            <p class="brand-subtitle">Arunachal Pradesh Drainage Information System</p>
            <p class="brand-gov">Government of Arunachal Pradesh</p>
            <div class="brand-divider" />
            <p class="brand-desc">
              A comprehensive geospatial platform for drainage monitoring, river basin analysis, and terrain assessment across Arunachal Pradesh.
            </p>
          </div>
        </div>

        <!-- Right panel – form -->
        <div class="auth-form-panel">
          <!-- Mobile header -->
          <div class="d-flex d-md-none align-center mb-6 gap-3">
            <v-img src="../../assets/images/image.png" width="44" />
            <div>
              <p class="text-body-1 font-weight-bold" style="line-height:1.2">APDIS</p>
              <p class="text-caption text-medium-emphasis">Govt. of Arunachal Pradesh</p>
            </div>
          </div>

          <div class="back-home-row">
            <RouterLink to="/" class="back-home-link">
              <v-icon icon="mdi-arrow-left" size="14" class="mr-1" />
              Back to Home
            </RouterLink>
          </div>

          <h2 class="form-title mt-4">Welcome back</h2>
          <p class="form-subtitle">Sign in to your account to continue</p>

          <Form @submit="onSubmit" class="mt-6">
            <div class="field-group">
              <label class="field-label">Email Address</label>
              <Field
                name="email"
                type="email"
                rules="email|required"
                placeholder="you@example.com"
                class="field-input"
                :class="{ 'field-input--error': emailError }"
              />
              <ErrorMessage name="email" class="field-error" v-slot="{ message }">
                <span class="field-error">{{ message }}</span>
              </ErrorMessage>
            </div>

            <div class="field-group mt-4">
              <div class="d-flex justify-space-between align-center mb-1">
                <label class="field-label">Password</label>
                <RouterLink to="/forgot-password" class="forgot-link">Forgot password?</RouterLink>
              </div>
              <div class="password-wrapper">
                <Field
                  name="password"
                  :type="showPassword ? 'text' : 'password'"
                  rules="min:6|required|max:50"
                  placeholder="••••••••"
                  class="field-input"
                />
                <button type="button" class="password-toggle" @click="showPassword = !showPassword" tabindex="-1">
                  <v-icon :icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'" size="18" />
                </button>
              </div>
              <ErrorMessage name="password" v-slot="{ message }">
                <span class="field-error">{{ message }}</span>
              </ErrorMessage>
            </div>

            <v-btn
              type="submit"
              :loading="loading"
              block
              height="44"
              class="login-btn mt-6"
              color="primary"
              rounded="lg"
            >
              <span v-if="!loading">Sign In</span>
            </v-btn>
          </Form>
        </div>
      </div>
    </v-container>
  </div>
</template>

<script>
import { Form, Field, defineRule, ErrorMessage } from "vee-validate";
import { required, min, max, email } from "@vee-validate/rules";
import { RouterLink } from "vue-router";
import { useToast } from "vue-toastification";
import "vue-toastification/dist/index.css";
import { login } from "@/services/api";
import router from "@/router";

defineRule("required", required);
defineRule("min", min);
defineRule("max", max);
defineRule("email", email);

export default {
  components: { Form, Field, ErrorMessage, RouterLink },
  data() {
    return { loading: false, showPassword: false };
  },
  beforeMount() {
    const raw = localStorage.getItem("userData");
    if (raw) {
      try {
        const { token } = JSON.parse(raw);
        if (token) { router.push("/dashboard"); return; }
      } catch (_) { localStorage.removeItem("userData"); }
    }
  },
  methods: {
    async onSubmit(values) {
      const toast = useToast();
      this.loading = true;
      try {
        const { data } = await login(values.email, values.password);
        localStorage.setItem("userData", JSON.stringify(data));
        toast.success("Welcome back!", { position: "top-right", timeout: 2000 });
        router.push("/dashboard");
      } catch (error) {
        const msg = error.response?.data?.message || "Invalid credentials. Please try again.";
        toast.error(msg, { position: "top-right", timeout: 4000 });
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.auth-bg {
  min-height: 100vh;
  background: linear-gradient(135deg, #0b1e3f 0%, #1a3a6b 50%, #0d2d5e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-card {
  display: flex;
  width: 100%;
  max-width: 900px;
  min-height: 520px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.4);
}

/* ── Left branding panel ── */
.auth-brand {
  flex: 1;
  background: linear-gradient(160deg, #1867C0 0%, #0d4fa0 60%, #0a3d7a 100%);
  padding: 48px 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.auth-brand::before {
  content: '';
  position: absolute;
  top: -60px;
  right: -60px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: rgba(255,255,255,0.06);
}

.auth-brand::after {
  content: '';
  position: absolute;
  bottom: -80px;
  left: -40px;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: rgba(255,255,255,0.04);
}

.brand-content {
  position: relative;
  z-index: 1;
  color: white;
}

.brand-logo {
  filter: brightness(0) invert(1);
  opacity: 0.9;
}

.brand-title {
  font-size: 2.4rem;
  font-weight: 800;
  letter-spacing: 2px;
  color: white;
  margin-bottom: 4px;
}

.brand-subtitle {
  font-size: 0.95rem;
  color: rgba(255,255,255,0.85);
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 4px;
}

.brand-gov {
  font-size: 0.8rem;
  color: rgba(255,255,255,0.6);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 24px;
}

.brand-divider {
  width: 40px;
  height: 3px;
  background: rgba(255,255,255,0.4);
  border-radius: 2px;
  margin-bottom: 20px;
}

.brand-desc {
  font-size: 0.85rem;
  color: rgba(255,255,255,0.7);
  line-height: 1.7;
  max-width: 280px;
}

/* ── Right form panel ── */
.auth-form-panel {
  flex: 1;
  background: #ffffff;
  padding: 48px 44px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.form-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 6px;
}

.form-subtitle {
  font-size: 0.9rem;
  color: #64748b;
}

/* ── Fields ── */
.field-group {
  display: flex;
  flex-direction: column;
}

.field-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 6px;
  letter-spacing: 0.02em;
}

.field-input {
  box-sizing: border-box;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  width: 100%;
  height: 44px;
  padding: 0 14px;
  font-size: 0.92rem;
  color: #0f172a;
  background: #f8fafc;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  outline: none;
}

.field-input:focus {
  border-color: #1867C0;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(24, 103, 192, 0.12);
}

.field-input::placeholder {
  color: #94a3b8;
}

.field-error {
  color: #dc2626;
  font-size: 0.78rem;
  margin-top: 4px;
  display: block;
}

.password-wrapper {
  position: relative;
}

.password-wrapper .field-input {
  padding-right: 42px;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #94a3b8;
  padding: 0;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}

.password-toggle:hover {
  color: #1867C0;
}

.forgot-link {
  font-size: 0.8rem;
  color: #1867C0;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.forgot-link:hover {
  color: #0d4fa0;
  text-decoration: underline;
}

.login-btn {
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  text-transform: none;
  box-shadow: 0 4px 14px rgba(24, 103, 192, 0.35);
  transition: box-shadow 0.2s, transform 0.15s;
}

.login-btn:hover {
  box-shadow: 0 6px 20px rgba(24, 103, 192, 0.45);
  transform: translateY(-1px);
}

.back-home-link {
  display: inline-flex;
  align-items: center;
  font-size: 0.8rem;
  color: #1867C0;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.back-home-link:hover {
  color: #0d4fa0;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .auth-card {
    border-radius: 16px;
    max-width: 440px;
  }
  .auth-form-panel {
    padding: 36px 28px;
  }
}
</style>
