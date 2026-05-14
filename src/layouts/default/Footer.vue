<template>
  <div class="bg-bgColor">
    <v-container class="bg-bgColor my-8">
      <v-row class="d-flex justify-space-between">
        <v-col cols="2">
          <v-img
            class=""
            style=""
            :width="170"
            aspect-ratio="16/9"
            cover
            src="../../assets/images/image.png"
          >
          </v-img>
        </v-col>
        <v-col cols="4">
          <h3 class="mb-2 font-weight-regular">About APSAC</h3>
          <p class="text-body-2 font-weight-light pr-10 mr-5">
            The APSAC, established in 1996 under the Arunachal Pradesh
            government's Department of Science and Technology, functions
            independently and serves as the central hub for remote sensing
            programs in the state.
          </p>
          <div>
            <v-icon
              class="on-hover mr-5 mt-3"
              color="red"
              icon="mdi-facebook"
            ></v-icon>
            <v-icon
              class="on-hover mr-5 mt-3"
              color="red"
              icon="mdi-twitter"
            ></v-icon>
            <v-icon
              class="on-hover mr-5 mt-3"
              color="red"
              icon="mdi-youtube"
            ></v-icon>
            <v-icon
              class="on-hover mr-5 mt-3"
              color="red"
              icon="mdi-google"
            ></v-icon>
          </div>
        </v-col>
        <v-col cols="4">
          <h3 class="font-weight-regular mb-2">Important Links</h3>
          <ul>
            <a href="https://www.srsac.arunachal.gov.in/" target="_blank"  >
              <li class="on-hover font-weight-light text-body-2 ml-3 mb-2">
                Arunachal Pradesh space application centre
              </li>
            </a>
            <a href="https://pmgatishakti.gov.in/pmgatishakti/login" target="_blank">
              <li class="on-hover font-weight-light text-body-2 ml-3 mb-2">
                PM Gathi Shakti
              </li>
            </a>
            <a href="https://arunachalpradesh.gov.in/" target="_blank">
              <li class="on-hover font-weight-light text-body-2 ml-3 mb-2">
                Government of Arunachal Pradesh
              </li>
            </a>
            <a href="https://nesac.gov.in/" target="_blank">
              <li class="on-hover font-weight-light text-body-2 ml-3 mb-2">
                North Eastern Space Applications Centre (NESAC)
              </li>
            </a>
            <a href="https://www.iirs.gov.in/" target="_blank">
              <li class="on-hover font-weight-light text-body-2 ml-3 mb-2">
                Indian Institute of Remote Sensing (IIRS)
              </li>
            </a>
          </ul>
        </v-col>
      </v-row>

      <div class="mt-6">
        <div class="bg-bgColor mt-10 text-center justify-center">
          <p class="font-weight-light text-body-2">
            © 2021 Content published and managed by State Remote Sensing
            Application Center,GoAP. Designed & developed by Dept.of IT &
            Communication, GoAP.
          </p>
          <div class="d-flex mr-6 text-center justify-center">
            <p
              class="on-hover mr-16 ml-16 pl-8 pr-4 mt-2 pl-4 font-weight-light text-subtitle-2"
            >
              Website Policies
            </p>
            <p
              class="on-hover mr-16 pr-4 mt-2 font-weight-light text-subtitle-2"
            >
              Disclaimer
            </p>
            <p
              class="on-hover mr-16 pr-4 mt-2 font-weight-light text-subtitle-2"
            >
              Terms & Conditions
            </p>
            <p
              class="on-hover mr-16 pr-4 mt-2 font-weight-light text-subtitle-2"
            >
              &copy Copyright
            </p>
            <p
              class="on-hover mr-16 pr-4 mt-2 font-weight-light text-subtitle-2"
            >
              Designed & developed by APSAC.
            </p>
          </div>
        </div>
      </div>
    </v-container>
  </div>
</template>

<style scoped>
a {
  color: black;
  text-decoration: none;
}
.on-hover:hover {
  cursor: pointer;
  color: #1000be;
  text-decoration: underline;transform: scale(1.015);
}
</style>
