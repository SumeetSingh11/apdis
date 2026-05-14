<template>
  <div class="d-flex">
    <IconComp
      :iconStyle="'pl-2'"
      :iconName="'mdi-magnify'"
      :iconColor="'white'"
    />
    <select
      placeholder="Districts"
      class="rounded-xl pl-3 px-2 text-white"
      style="width: 100%"
      v-model="selectedDistrict"
      @change="emitSelectedDistrict()"
    >
      <option placeholder="District" value="Districts">Districts</option>
      <option
        v-for="dist in districtAP"
        :key="dist.distId"
        class="text-black"
      >
        {{ dist.district }}
      </option>
    </select>
  </div>
</template>

<script>
import DashboardButton from "./DashboardButton.vue";
import IconComp from "./IconComp.vue";
export default {
  components: {
    IconComp,
    DashboardButton,
  },

  data() {
    return {
      selectedDistrict: "",
      districtAP: null,
      apDistrictsWithIds: [
        { distId: 1, district: "Lower Siang" },
        { distId: 2, district: "East Siang" },
        { distId: 3, district: "Siang " },
        { distId: 4, district: "Kra Daadi " },
        { distId: 5, district: "Kurung Kumey " },
        { distId: 6, district: "Upper Siang " },
        { distId: 7, district: "Lower Subansiri " },
        { distId: 8, district: "Tawang " },
        { distId: 9, district: "Upper Subansiri " },
        { distId: 10, district: "West Kameng " },
        { distId: 11, district: "Leparada " },
        { distId: 12, district: "West Siang " },
        { distId: 13, district: "Shi-Yomi " },
        { distId: 14, district: "Pakke-Kessang " },
        { distId: 15, district: "East Kameng " },
        { distId: 16, district: "Dibang Valley " },
        { distId: 17, district: "Lower Dibang Valley " },
        { distId: 18, district: "Lohit " },
        { distId: 19, district: "Anjaw " },
        { distId: 20, district: "Changlang " },
        { distId: 21, district: "Namsai " },
        { distId: 22, district: "Tirap " },
        { distId: 23, district: "Papumpare " },
        { distId: 24, district: "Kamle " },
        { distId: 25, district: "Longding " },
      ],
    };
  },

  methods: {
    handlerDistrictSort() {
      this.apDistrictsWithIds.sort((a, b) => {
        let fa = a.district.toLowerCase(),
            fb = b.district.toLowerCase();

        if (fa < fb) {
          return -1;
        }
        if (fa > fb) {
          return 1;
        }
        return 0;
      });
    },
    emitSelectedDistrict() {
      this.$emit("district-selected", this.selectedDistrict);
    },
  },
  mounted() {
  this.handlerDistrictSort()
  }
};
</script>
