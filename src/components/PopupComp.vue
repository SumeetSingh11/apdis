<template>
  <div class="text-center">
    <v-btn
      color="#192642"
      class="bg-dashboardButtonBgColor text-end justify-end align-center"
    >
      Create New User
      <v-icon icon="mdi-text-box-plus-outline ml-4"></v-icon>
      <v-dialog v-model="dialog" activator="parent" width="550"  transition="dialog-top-transition" >
        <v-card>
          <v-row class="mt-0 pt-0 mb-0 pb-0 ml-4 mr-8">
            <Form @submit="onSubmit()">
              <center class="text-h4 my-4">Registration</center>
              <v-row>
                <v-card class="mx-5 mt-4 pr-4 mb-4" width="500">
                  <!-- Full Name  -->
                  <v-col cols="12" class="ml-3 my-0">
                    <Field
                      name="fullName"
                      rules="required"
                      type="text"
                      placeholder="Full Name"
                      class="custom-form-style form-input pl-3"
                    />
                    <div>
                      <ErrorMessage
                        name="fullName"
                        class="error-msg text-red mb-0 pb-0"
                      />
                    </div>
                  </v-col>

                  <!-- Email Address -->
                  <v-col cols="12" class="ml-3">
                    <Field
                      name="email"
                      rules="email|required"
                      type="email"
                      placeholder="email"
                      class="custom-form-style form-input pl-3"
                    />
                    <div>
                      <ErrorMessage
                        name="email"
                        class="error-msg text-red mb-0 pb-0"
                      />
                    </div>
                  </v-col>

                  <!-- Phone Number  -->
                  <v-col cols="12" class="ml-3">
                    <Field
                      name="phoneNumber"
                      rules="required|integer|min:10|max:10"
                      type="integer"
                      placeholder="Phone Number"
                      class="custom-form-style form-input pl-3"
                    />
                    <div>
                      <ErrorMessage
                        name="phoneNumber"
                        class="error-msg text-red mb-0 pb-0"
                      />
                    </div>
                  </v-col>

                  <!-- Password  -->
                  <v-col cols="12" class="ml-3">
                    <Field
                      name="password"
                      rules="min:6|max:10|required"
                      type="password"
                      placeholder="Password"
                      class="custom-form-style form-input pl-3"
                    />
                    <div>
                      <ErrorMessage
                        name="password"
                        class="error-msg text-red mb-0 pb-0"
                      />
                    </div>
                  </v-col>

                  <!-- Confirm Password  -->
                  <v-col cols="12" class="ml-3">
                    <Field
                      name="password_confirmation"
                      type="password_confirmation"
                      placeholder="Confirm Password"
                      rules="confirmed:@password"
                      class="custom-form-style form-input pl-3"
                    >
                    </Field>
                    <div>
                      <ErrorMessage
                        name="password_confirmation"
                        class="error-msg text-red mb-0 pb-0"
                      />
                    </div>
                  </v-col>

                  <!-- Select Department  -->
                  <v-col cols="12" class="ml-3">
                    <Field
                      name="departmentField"
                      as="select"
                      rules="required"
                      style="border: 1px solid green; width: 100%"
                      class="px-1 py-0.5 pl-2 rounded"
                    >
                      <option value="" disabled>Select Department</option>
                      <option
                        v-for="department in departments"
                        :key="index"
                        :value="department"
                        :selected="value && value.includes(department)"
                      >
                        {{ department }}
                      </option>
                    </Field>

                    <div>
                      <ErrorMessage
                        name="departmentField"
                        class="error-msg text-red mb-0 pb-0"
                      />
                    </div>
                  </v-col>

                  <!-- Select Designation  -->
                  <v-col cols="12" class="ml-3">
                    <Field
                      rules="required"
                      name="designationField"
                      as="select"
                      class="px-1 py-0.5 pl-2 rounded"
                      style="border: 1px solid green; width: 100%"
                    >
                      <option value="" disabled>Select Designation</option>
                      <option
                        v-for="designation in designations"
                        :key="index"
                        :value="designation"
                        :selected="value && value.includes(designation)"
                      >
                        {{ designation }}
                      </option>
                    </Field>
                    <ErrorMessage
                      name="designationField"
                      class="error-msg text-red mb-0 pb-0"
                    />
                  </v-col>

                  <!-- Select Role  -->
                  <v-col cols="12" class="ml-3">
                    <Field
                      rules="required"
                      style="border: 1px solid green; width: 100%"
                      name="roleField"
                      as="select"
                      class="px-1 py-0.5 pl-2 rounded"
                    >
                      <option value="" disabled>Select Role</option>
                      <option
                        v-for="role in roles"
                        :key="index"
                        :value="role"
                        :selected="value && value.includes(role)"
                      >
                        {{ role }}
                      </option>
                    </Field>
                    <ErrorMessage
                      name="roleField"
                      class="error-msg text-red mb-0 pb-0"
                    />
                  </v-col>

                  <!-- Button Component to submit form data  -->
                  <v-row class="d-flex justify-end">
                    <v-col cols="12" class="mb-4 align-center text-end">
                      <ButtonComp class="p-2" :data="'Submit'" />
                    </v-col>
                  </v-row>
                </v-card>
              </v-row>
            </Form>
          </v-row>

          <v-card-actions class="mx-4 rounded">
            <v-btn color="orange" block @click="dialog = false"
              >Close Dialog</v-btn
            >
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-btn>
  </div>
</template>
<script>
import { Form, Field, defineRule, ErrorMessage } from "vee-validate";

import {
  required,
  min,
  email,
  max,
  confirmed,
  integer,
} from "@vee-validate/rules";

import FormHeading from "./FormHeading.vue";
import FormHeader from "./FormHeader.vue";
import ButtonComp from "../components/ButtonComp.vue";

defineRule("required", required);
defineRule("min", min);
defineRule("max", max);
defineRule("confirmed", confirmed);
defineRule("integer", integer);
defineRule("email", email);

export default {
  data() {
    return {
      dialog: false,
      departments: ["Agriculture", "Earth Sciences", "other"],
      designations: ["Engineer", "Developer", "Designer", "other"],
      roles: ["Admin", "User"],
    };
  },

  components: {
    Form,
    Field,
    ErrorMessage,
    FormHeading,
    FormHeader,
    ButtonComp,
  },

  methods: {
    onSubmit(values) {
      console.log("Form data", values);
      alert("Form data", values);
    },
  },
};
</script>

<style scoped >
.custom-form-style {
  width: 100%;
  background-color: #f5f7fa;
  padding: 4px;
  border-radius: 6px;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 4px 6px -2px,
    rgba(99, 99, 99, 0.3) 0 px 8px 16px 0px,
    rgba(99, 99, 99, 0 04) 0px 16px 32px 0px;
}
</style>
