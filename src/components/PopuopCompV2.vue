<template>
  <div class="text-center">
    <v-btn
      color="#192642"
      class="bg-dashboardButtonBgColor text-end justify-end align-center"
    >
      Create New User
      <v-icon icon="mdi-text-box-plus-outline ml-4"></v-icon>
      <v-dialog v-model="dialog" activator="parent" width="550">
        <v-card>
          <div>
            <Form @submit="onSubmit()">
              <!-- Registration Header -->
              <div
              style="border-bottom:6px solid  #DBD7D8"
                class="text-h5 bg- py-4 d-flex justify-center text-center align-center"
              >
                <p>REGISTER NEW ACCOUNT</p>
              </div>

              <!-- inputs container -->
              <div>
                <v-card elevation="0" class="mx-5 mt-4 pr-4 mb-4" width="500">
                  <!-- Full Name  -->
                  <div  class="custom-bottom-border d-flex ml-3 mb-3 ">
                    <div>
                      <v-icon
                        color="registrationIconColor"
                        icon="mdi-account-circle"
                        size="30"
                      ></v-icon>
                    </div>
                    <div class="custom-form-style ml-3">
                      <Field
                        name="fullName"
                        rules="required"
                        type="text"
                        placeholder="Full Name"
                        class="custom-form-style input-border form-input pl-3  "
                      />
                      <div>
                        <ErrorMessage
                          name="fullName"
                          class="error-msg text-red"
                        />
                      </div>
                    </div>
                  </div>

                  <!-- Email Address -->
                  <div cols="12" class="custom-bottom-border d-flex ml-3 mb-3">
                    <div>
                      <v-icon color="registrationIconColor" icon="mdi-email"  size="30"></v-icon>
                    </div>
                    <div class="custom-form-style ml-3">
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
                    </div>
                  </div>

                  <!-- Phone Number  -->
                  <div cols="12" class="custom-bottom-border d-flex ml-3 mb-3">
                    <div>
                      <v-icon
                      color="registrationIconColor"
                        icon="mdi-phone-outline"
                        size="30"
                      ></v-icon>
                    </div>
                    <div class="custom-form-style ml-3">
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
                    </div>
                  </div>

                  <!-- Password  -->
                  <div cols="12" class="custom-bottom-border d-flex ml-3 mb-3">
                    <div>
                      <v-icon color="registrationIconColor" icon="mdi-lock"  size="30"></v-icon>
                    </div>
                    <div class="custom-form-style ml-3">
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
                    </div>
                  </div>

                  <!-- Confirm Password  -->
                  <div cols="12" class="custom-bottom-border d-flex ml-3 mb-3">
                    <div>
                      <v-icon
                      color="registrationIconColor"
                        icon="mdi-lock-check"
                        size="30"
                      ></v-icon>
                    </div>
                    <div class="custom-form-style ml-3">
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
                    </div>
                  </div>

                  <!-- dropdown container  -->

                  <!-- Select Department  -->
                  <div cols="12" class="custom-bottom-border d-flex ml-3 mb-3">
                    <div>
                      <v-icon color="registrationIconColor" icon="mdi-office-building-outline" size="30" ></v-icon>
                    </div>
                      <Field
                        name="departmentField"
                        as="select"
                        rules="required"
                        class="custom-form-style ml-6 rounded text-grey"
                      >
                        <option value="" disabled class="text-grey">Select Department</option>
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
                    </div>
                      
                    </div>
                    <div>
                      <ErrorMessage
                        name="departmentField"
                        class="error-msg text-red ml-16"
                      />
                    </div>

                  <!-- Select Designation  -->
                  <div>
                    <div class="d-flex custom-bottom-border ml-3 mb-3">
                      <div>
                        <v-icon color="registrationIconColor" icon="mdi-account-circle-outline" size="30" ></v-icon>
                      </div>

                      <Field
                        rules="required"
                        name="designationField"
                        as="select"
                        class="ml-6 rounded custom-form-style text-grey"
                      >
                        <option value="" disabled >Select Designation</option>
                        <option
                          v-for="designation in designations"
                          :key="index"
                          :value="designation"
                          :selected="value && value.includes(designation)"
                        >
                          {{ designation }}
                        </option>
                      </Field>
                    </div>
                    <ErrorMessage
                      name="designationField"
                      class="error-msg text-red ml-16"
                    />

                    <!-- Select Role  -->
                    <div class="d-flex custom-bottom-border ml-4 mb-3" >
                      <div>
                        <v-icon color="registrationIconColor" icon="mdi-swap-horizontal" size="30" ></v-icon>
                      </div>
                      <Field
                      rules="required"
                      
                      name="roleField"
                      as="select"
                      class="rounded custom-form-style pl-3 ml-3 text-grey "
                      >
                        <option value="" disabled >Select Role</option>
                        <option
                          v-for="role in roles"
                          :key="index"
                          :value="role"
                          :selected="value && value.includes(role)"
                        >
                          {{ role }}
                        </option>
                      </Field>

                    </div>
                    <ErrorMessage
                      name="roleField"
                      class="error-msg text-red mb-0 ml-16"
                    />
                  </div>

                  <!-- Button Component to submit form data  -->
                  <div class="d-flex justify-end">
                    <div class=" align-center text-end">
                      <ButtonComp :data="'Submit'" />
                    </div>
                  </div>
                </v-card>
              </div>
            </Form>
          </div>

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

<style scoped lang="scss">
.input-border {
  border-color: white !important;  
}

.input-border:focus {
  border-color: white !important;  
}

input[type=text]:focus {
  border: 0px solid #555;
}
.custom-bottom-border {
  border-bottom: 1px solid rgba(99, 99, 99, 0.4);
  /* opacity: 0.5; */
}
.custom-form-style {
  width: 100%;
  /* background-color: #f5f7fa; */
  padding: 2px;
  border-radius: 3px;
  /* box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 4px 6px -2px,
    rgba(99, 99, 99, 0.3) 0 px 8px 16px 0px,
    rgba(99, 99, 99, 0 04) 0px 16px 32px 0px; */
}

.custom-form-style[data-v-78ee15f2] {
  background-color: rgb(255, 255, 255);
  border-radius: 0px rgba(255, 255, 255, 0.5);
  border-color: white;
}
</style>
