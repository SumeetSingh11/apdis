<template>
  <div>
    <v-btn
      color="primary"
      rounded="lg"
      prepend-icon="mdi-account-plus-outline"
      @click="dialog = true"
      class="create-btn"
    >
      Add User
    </v-btn>

    <v-dialog v-model="dialog" width="540" persistent>
      <v-card rounded="xl" elevation="0" class="dialog-card">
        <!-- Header -->
        <div class="dialog-header">
          <div class="dialog-header-icon">
            <v-icon icon="mdi-account-plus-outline" size="20" color="white" />
          </div>
          <div>
            <h3 class="dialog-title">Create New User</h3>
            <p class="dialog-subtitle">Fill in the details to register a new account</p>
          </div>
          <v-btn
            icon="mdi-close"
            variant="text"
            size="small"
            color="white"
            class="ml-auto"
            @click="handleClose"
          />
        </div>

        <!-- Form -->
        <v-card-text class="dialog-body">
          <form @submit.prevent="submit">
            <div class="form-grid">
              <!-- Name -->
              <div class="field-group field-group--full">
                <label class="field-label">Full Name <span class="required">*</span></label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-account-outline" size="16" class="input-icon" />
                  <input
                    v-model="name.value.value"
                    type="text"
                    placeholder="Enter full name"
                    class="field-input"
                    :class="{ 'field-input--error': name.errorMessage.value }"
                  />
                </div>
                <span v-if="name.errorMessage.value" class="field-error">{{ name.errorMessage.value }}</span>
              </div>

              <!-- Email -->
              <div class="field-group field-group--full">
                <label class="field-label">Email Address <span class="required">*</span></label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-email-outline" size="16" class="input-icon" />
                  <input
                    v-model="email.value.value"
                    type="email"
                    placeholder="user@example.com"
                    class="field-input"
                    :class="{ 'field-input--error': email.errorMessage.value }"
                  />
                </div>
                <span v-if="email.errorMessage.value" class="field-error">{{ email.errorMessage.value }}</span>
              </div>

              <!-- Phone -->
              <div class="field-group">
                <label class="field-label">Phone Number</label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-phone-outline" size="16" class="input-icon" />
                  <input
                    v-model="phone.value.value"
                    type="number"
                    placeholder="10-digit number"
                    class="field-input"
                    :class="{ 'field-input--error': phone.errorMessage.value }"
                  />
                </div>
                <span v-if="phone.errorMessage.value" class="field-error">{{ phone.errorMessage.value }}</span>
              </div>

              <!-- Role -->
              <div class="field-group">
                <label class="field-label">Role <span class="required">*</span></label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-shield-account-outline" size="16" class="input-icon" />
                  <select
                    v-model="roles.value.value"
                    class="field-input field-select"
                    :class="{ 'field-input--error': roles.errorMessage.value }"
                  >
                    <option value="" disabled>Select role</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                  </select>
                </div>
                <span v-if="roles.errorMessage.value" class="field-error">{{ roles.errorMessage.value }}</span>
              </div>

              <!-- Password -->
              <div class="field-group">
                <label class="field-label">Password <span class="required">*</span></label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-lock-outline" size="16" class="input-icon" />
                  <input
                    v-model="password.value.value"
                    :type="showPwd ? 'text' : 'password'"
                    placeholder="Min. 6 characters"
                    class="field-input"
                    :class="{ 'field-input--error': password.errorMessage.value }"
                  />
                  <button type="button" class="eye-btn" @click="showPwd = !showPwd" tabindex="-1">
                    <v-icon :icon="showPwd ? 'mdi-eye-off-outline' : 'mdi-eye-outline'" size="15" />
                  </button>
                </div>
                <span v-if="password.errorMessage.value" class="field-error">{{ password.errorMessage.value }}</span>
              </div>

              <!-- Confirm Password -->
              <div class="field-group">
                <label class="field-label">Confirm Password <span class="required">*</span></label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-lock-check-outline" size="16" class="input-icon" />
                  <input
                    v-model="password_confirmation.value.value"
                    :type="showConfirm ? 'text' : 'password'"
                    placeholder="Repeat password"
                    class="field-input"
                    :class="{ 'field-input--error': password_confirmation.errorMessage.value }"
                  />
                  <button type="button" class="eye-btn" @click="showConfirm = !showConfirm" tabindex="-1">
                    <v-icon :icon="showConfirm ? 'mdi-eye-off-outline' : 'mdi-eye-outline'" size="15" />
                  </button>
                </div>
                <span v-if="password_confirmation.errorMessage.value" class="field-error">{{ password_confirmation.errorMessage.value }}</span>
              </div>

              <!-- Department -->
              <div class="field-group field-group--full">
                <label class="field-label">Department <span class="required">*</span></label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-office-building-outline" size="16" class="input-icon" />
                  <select
                    v-model="department.value.value"
                    class="field-input field-select"
                    :class="{ 'field-input--error': department.errorMessage.value }"
                  >
                    <option value="" disabled>Select department</option>
                    <option v-for="d in departments" :key="d" :value="d">{{ d }}</option>
                  </select>
                </div>
                <span v-if="department.errorMessage.value" class="field-error">{{ department.errorMessage.value }}</span>
              </div>

              <!-- Designation -->
              <div class="field-group field-group--full">
                <label class="field-label">Designation <span class="required">*</span></label>
                <div class="input-wrapper">
                  <v-icon icon="mdi-badge-account-outline" size="16" class="input-icon" />
                  <select
                    v-model="designation.value.value"
                    class="field-input field-select"
                    :class="{ 'field-input--error': designation.errorMessage.value }"
                  >
                    <option value="" disabled>Select designation</option>
                    <option v-for="d in designations" :key="d" :value="d">{{ d }}</option>
                  </select>
                </div>
                <span v-if="designation.errorMessage.value" class="field-error">{{ designation.errorMessage.value }}</span>
              </div>
            </div>
          </form>
        </v-card-text>

        <!-- Footer -->
        <div class="dialog-footer">
          <v-btn variant="text" color="grey" @click="handleClose" class="footer-btn">Cancel</v-btn>
          <div class="d-flex gap-2">
            <v-btn variant="outlined" color="grey" @click="handleReset" class="footer-btn">Clear</v-btn>
            <v-btn
              color="primary"
              :loading="submitting"
              @click="submit"
              rounded="lg"
              class="footer-btn footer-btn--primary"
            >
              Create User
            </v-btn>
          </div>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useField, useForm } from "vee-validate";
import { useToast } from "vue-toastification";
import "vue-toastification/dist/index.css";
import { createUser } from "@/services/api";

const emit = defineEmits(["user-created"]);

const dialog = ref(false);
const submitting = ref(false);
const showPwd = ref(false);
const showConfirm = ref(false);

const departments = [
  "Arunachal Pradesh Space Application Centre",
  "Water Resources Department",
  "Forest Department",
  "Other",
];

const designations = [
  "Project Associate",
  "Senior Project Associate",
  "Scientist-SC",
  "Technical Officer",
  "Engineer",
  "Other",
];

const { handleSubmit, handleReset: resetForm } = useForm({
  validationSchema: {
    name: (v) => (v?.length >= 2 ? true : "Name must be at least 2 characters."),
    phone: (v) => (!v || (v.toString().length === 10 && /^\d+$/.test(v)) ? true : "Phone must be exactly 10 digits."),
    email: (v) => (/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(v) ? true : "Enter a valid email address."),
    password: (v) => (v?.length >= 6 ? true : "Password must be at least 6 characters."),
    password_confirmation: (v) => (v === password.value.value ? true : "Passwords do not match."),
    department: (v) => (v ? true : "Please select a department."),
    designation: (v) => (v ? true : "Please select a designation."),
    roles: (v) => (v ? true : "Please select a role."),
  },
});

const name = useField("name");
const phone = useField("phone");
const email = useField("email");
const password = useField("password");
const password_confirmation = useField("password_confirmation");
const department = useField("department");
const designation = useField("designation");
const roles = useField("roles");

const handleClose = () => { dialog.value = false; handleReset(); };
const handleReset = () => { resetForm(); };

const submit = handleSubmit(async (values) => {
  const toast = useToast();
  submitting.value = true;
  try {
    const payload = { ...values, roles: values.roles === "admin" ? true : false };
    await createUser(payload);
    toast.success("User created successfully!", { position: "top-right", timeout: 3000 });
    dialog.value = false;
    handleReset();
    emit("user-created");
  } catch (error) {
    const msg = error.response?.data?.message || "Registration failed. Please try again.";
    toast.error(msg, { position: "top-right", timeout: 4000 });
  } finally {
    submitting.value = false;
  }
});
</script>

<style scoped>
.create-btn {
  font-weight: 600;
  font-size: 0.85rem;
  text-transform: none;
  letter-spacing: 0.01em;
}

/* Dialog */
.dialog-card {
  border: 1px solid #e2e8f0 !important;
  overflow: hidden;
}

.dialog-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 24px;
  background: linear-gradient(135deg, #0b1e3f, #1867C0);
}

.dialog-header-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.dialog-title {
  font-size: 1rem;
  font-weight: 700;
  color: white;
  margin: 0 0 2px;
}

.dialog-subtitle {
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.65);
  margin: 0;
}

.dialog-body {
  padding: 24px !important;
  max-height: 460px;
  overflow-y: auto;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.field-group--full {
  grid-column: 1 / -1;
}

.field-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #374151;
  letter-spacing: 0.02em;
}

.required {
  color: #dc2626;
  margin-left: 2px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 10px;
  color: #94a3b8;
  pointer-events: none;
}

.field-input {
  box-sizing: border-box;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  width: 100%;
  height: 38px;
  padding: 0 12px 0 32px;
  font-size: 0.84rem;
  color: #0f172a;
  background: #f8fafc;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  appearance: none;
}

.field-input:focus {
  border-color: #1867C0;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(24, 103, 192, 0.1);
}

.field-input::placeholder { color: #94a3b8; }

.field-input--error {
  border-color: #dc2626;
  background: #fff5f5;
}

.field-select {
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24'%3E%3Cpath fill='%2394a3b8' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  padding-right: 28px;
}

.eye-btn {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  color: #94a3b8;
  padding: 0;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}

.eye-btn:hover { color: #1867C0; }

.field-error {
  font-size: 0.72rem;
  color: #dc2626;
}

/* Footer */
.dialog-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-top: 1px solid #f1f5f9;
  background: #fafafa;
}

.footer-btn {
  font-size: 0.84rem;
  font-weight: 500;
  text-transform: none;
}

.footer-btn--primary {
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(24, 103, 192, 0.3);
}
</style>
