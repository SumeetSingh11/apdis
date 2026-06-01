<template>
  <div class="site-header">
    <v-container>
      <div class="d-flex align-center" id="header">
        <!-- Left logo -->
        <div class="header-logo-wrap">
          <v-img
            :width="85"
            aspect-ratio="1"
            cover
            src="../../assets/images/image.png"
            class="header-logo"
          />
        </div>

        <!-- Title block -->
        <div class="d-flex justify-start flex-column ml-4 header-titles">
          <h2 class="header-main-title">
            Arunachal Pradesh Drainage Information System (APDIS)
          </h2>
          <h3 class="header-sub-title">
            Arunachal Pradesh Space Application Center (APSAC)
          </h3>
          <h3 class="header-sub-title">
            Government of Arunachal Pradesh
          </h3>
        </div>

        <!-- Right logos -->
        <div class="header-right-logos ml-auto d-flex align-center gap-4">
          <v-img
            width="90"
            aspect-ratio="16/9"
            src="../../assets/images/g20.png"
            class="header-right-img"
          />
          <v-img
            width="120"
            aspect-ratio="16/9"
            src="../../assets/Azadi-Ka-Amrit-Mahotsav-Logo.png"
            class="header-right-img"
          />
        </div>
      </div>
    </v-container>
  </div>
</template>

<script setup></script>

<style scoped>
.site-header {
  background: linear-gradient(135deg, #0b1e3f 0%, #1a3a6b 50%, #0d2d5e 100%);
  padding: 14px 0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
}

.header-logo-wrap {
  flex-shrink: 0;
}

.header-logo {
  filter: brightness(0) invert(1);
  opacity: 0.92;
}

.header-titles {
  flex: 1;
}

.header-main-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.3px;
  line-height: 1.3;
}

.header-sub-title {
  font-size: 0.88rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.5;
}

.header-right-logos {
  flex-shrink: 0;
}

.header-right-img {
  filter: brightness(0) invert(1);
  opacity: 0.85;
}

@media (max-width: 768px) {
  .header-main-title {
    font-size: 1rem;
  }
  .header-sub-title {
    font-size: 0.78rem;
  }
  .header-right-logos {
    display: none !important;
  }
}
</style>
