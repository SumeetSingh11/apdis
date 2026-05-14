<template>
  <div class="map-wrapper">
    <!-- map container -->
    <div ref="mapContainer" class="map-container"></div>

    <!-- Zoom level indicator -->
    <div class="zoom-indicator">
      <v-icon icon="mdi-magnify-plus-outline" size="13" class="mr-1" />
      Zoom: <strong>{{ currentZoomLevel.toFixed(1) }}</strong>
    </div>

    <!-- Feature info popup -->
    <div
      v-if="matchedFeatureDataArray.length > 0"
      class="feature-popup"
      ref="popupContainer"
      @mousedown="startDragging"
      @mousemove="dragPopup"
      @mouseup="stopDragging"
      @mouseleave="stopDragging"
    >
      <div class="popup-header" @mousedown="enableDrag">
        <div class="popup-header-left">
          <v-icon icon="mdi-information-outline" size="14" class="mr-1" />
          Layer Information
        </div>
        <button class="popup-close" @click="closePopup">
          <v-icon icon="mdi-close" size="14" />
        </button>
      </div>
      <div class="popup-body">
        <div
          v-for="(featureData, index) in removeDuplicates(matchedFeatureDataArray, 'OBJECTID')"
          :key="index"
        >
          <div v-if="index > 0" class="popup-divider" />
          <div v-for="(value, key) in renamedFeatureData(featureData)" :key="key" class="popup-row">
            <span class="popup-key">{{ key }}</span>
            <span class="popup-val">{{ value }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Layer panel -->
    <div class="layer-panel">
      <div class="layer-panel-header">
        <v-icon icon="mdi-layers-triple-outline" size="16" class="mr-2" />
        <span>Layers</span>
      </div>
      <div class="layer-panel-body">
          <div class="layer-section-label">Administrative</div>
            <v-switch
              class="toggle-text"
              density="compact"
              label="District Boundary"
              color="primary"
              value="apAdmin"
              hide-details=""
              v-model="APAdmin"
              @click="handlerAdmin"
            >
            </v-switch>

            <v-switch
              v-model="circleBoundary"
              density="compact"
              class="text-start"
              label="Circle Boundary"
              color="secondary"
              value="circleBoundary"
              @click="handlerCircleBoundary"
              hide-details=""
            >
            </v-switch>
            <v-switch
              v-model="polyRiver"
              density="compact"
              class="text-start"
              label="River (polygon)"
              color="secondary"
              value="polyRiver"
              @click="handlerRiver"
              hide-details=""
            >
            </v-switch>
            <v-switch
              v-model="riverBasin"
              density="compact"
              class="text-start"
              label="River Basin"
              color="secondary"
              value="riverBasin"
              @click="handlerRiverBasin"
              hide-details=""
            >
            </v-switch>
            <v-switch
              v-model="riverLine"
              density="compact"
              class="text-start"
              label="River (Line)"
              color="secondary"
              value="riverLine"
              @click="handlerRiverLine"
              hide-details=""
            >
              <template v-slot:append>
                <v-tooltip
                  text="To visualize the layer zoom in the map to level 10"
                  location="top"
                >
                  <template v-slot:activator="{ props }">
                    <v-icon
                      v-bind="props"
                      icon="mdi-exclamation"
                      size="18"
                      @mouseenter="hover = true"
                      @mouseleave="hover = false"
                    ></v-icon>
                  </template>
                </v-tooltip>
              </template>
            </v-switch>

            <v-switch
              v-model="reservoirs"
              density="compact"
              class="text-start"
              label="Reservoirs"
              color="secondary"
              value="reservoirs"
              @click="handlerReservoirs"
              hide-details=""
            >
            </v-switch>
            <v-switch
              v-model="roads"
              density="compact"
              class="text-start"
              label="Roads"
              color="secondary"
              value="reservoirs"
              @click="handlerRoads"
              hide-details=""
            >
            </v-switch>
            <v-switch
              v-model="settlement"
              density="compact"
              class="text-start text-white font-weight-bold"
              label="Settlement"
              color="secondary"
              value="reservoirs"
              @click="handlerSettlement"
              hide-details=""
            >
            </v-switch>
            <v-switch
              v-model="dem"
              density="compact"
              class="text-start"
              label="DEM"
              color="secondary"
              value="dem"
              @click="handlerDEM"
              hide-details=""
            >
            </v-switch>

            <!-- ── Local tileserver layers ── -->
            <div class="layer-section-label mt-2">Terrain Analysis</div>

            <v-switch
              v-model="demColorized"
              density="compact"
              class="text-start"
              label="DEM Colorized"
              color="orange"
              value="demColorized"
              @click="handlerDemColorized"
              hide-details=""
            />
            <v-switch
              v-model="slopePercent"
              density="compact"
              class="text-start"
              label="Slope (%)"
              color="orange"
              value="slopePercent"
              @click="handlerSlopePercent"
              hide-details=""
            />
            <v-switch
              v-model="slopeDegree"
              density="compact"
              class="text-start"
              label="Slope (Degree)"
              color="orange"
              value="slopeDegree"
              @click="handlerSlopeDegree"
              hide-details=""
            />
            <v-switch
              v-model="slope8bit"
              density="compact"
              class="text-start"
              label="Slope (8-bit)"
              color="orange"
              value="slope8bit"
              @click="handlerSlope8bit"
              hide-details=""
            />
            <v-switch
              v-model="aspectMap"
              density="compact"
              class="text-start"
              label="Aspect Map"
              color="orange"
              value="aspectMap"
              @click="handlerAspectMap"
              hide-details=""
            />
      </div><!-- end layer-panel-body -->
    </div><!-- end layer-panel -->
  </div><!-- end map-wrapper -->
</template>

<script>
// mapbox gl
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import DistDropDownComp from "@/components/DistDropDownComp.vue";
import DashboardButton from "@/components/DashboardButton.vue";
import IconComp from "@/components/IconComp.vue";
import { useToast } from "vue-toast-notification";
import "vue-toast-notification/dist/theme-sugar.css";
import { VTooltip } from "v-tooltip";

// layer group plugin
import { MapboxStyleSwitcherControl } from "mapbox-gl-style-switcher";
import "mapbox-gl-style-switcher/styles.css";

// inspect tool plugin
import "@mapbox-controls/inspect/src/index.css";
import "@mapbox-controls/inspect/src/popup.js";

// distance measure tool / ruler
import RulerControl from "@mapbox-controls/ruler";
import "@mapbox-controls/ruler/src/index.css";

// layers / control type
import "@mapbox-controls/styles/src/index.css";

// animated popup
// map export
import {
  MapboxExportControl,
  Size,
  PageOrientation,
  Format,
  DPI,
} from "@watergis/mapbox-gl-export";
import "@watergis/mapbox-gl-export/css/styles.css";

export default {
  directives: {
    Tooltip: VTooltip,
  },

  components: {
    DistDropDownComp,
    DashboardButton,
    IconComp,
  },

  data() {
    return {
      map: null,
      APAdmin: false,
      polyRiver: false,
      riverBasin: false,
      riverLine: false,
      circleBoundary: false,
      settlement: false,
      reservoirs: false,
      roads: false,
      dem: false,
      districtData: [],
      selectedDistrict: "",
      matchedFeatureDataArray: [],
      currentZoomLevel: 7,
      uniqueFilteredArray: [],
      isDragging: false,
      initialMouseX: 0,
      initialMouseY: 0,
      initialPopupX: 0,
      initialPopupY: 0,
      // Local tileserver layers
      demColorized: false,
      slopePercent: false,
      slopeDegree: false,
      slope8bit: false,
      aspectMap: false,
    };
  },

  methods: {
    // // rename the origin key of the feature object
    renamedFeatureData(featureData) {
      const keyMapping = {
        Dist_name: "District",
        Cir_name: "Circle",
      };

      const renamedData = {};

      for (const key in featureData) {
        if (keyMapping[key]) {
          // If the key is in the mapping, use the new key name
          renamedData[keyMapping[key]] = featureData[key];
        } else {
          // If not in the mapping, use the original key name
          renamedData[key] = featureData[key];
        }
      }

      return renamedData;
    },

    // // dragging the event popup section
    startDragging(event) {
      if (this.isDragging) {
        this.initialMouseX = event.clientX;
        this.initialMouseY = event.clientY;
        const popupRect = this.$refs.popupContainer.getBoundingClientRect();
        this.initialPopupX = popupRect.left;
        this.initialPopupY = popupRect.top;
      }
    },

    // drag popup section state
    dragPopup(event) {
      if (this.isDragging) {
        const dx = event.clientX - this.initialMouseX;
        const dy = event.clientY - this.initialMouseY;
        this.$refs.popupContainer.style.left = this.initialPopupX + dx + "px";
        this.$refs.popupContainer.style.top = this.initialPopupY + dy + "px";
      }
    },

    // // change the dragging state to false on mouse leave
    stopDragging() {
      this.isDragging = false;
    },

    // // change the dragging state to true to start dragging
    enableDrag() {
      this.isDragging = true;
    },

    // // remove duplicate from the array of object
    removeDuplicates(arr, property) {
      let uniqueObjects = {};
      let newArray = [];

      for (let i = 0; i < arr.length; i++) {
        const obj = arr[i];
        const objProperty = obj[property];

        if (!uniqueObjects[objProperty]) {
          uniqueObjects[objProperty] = true;
          newArray.push(obj);
        }
      }

      return newArray;
    },

    // // Clear the array to close the popup
    closePopup() {
      this.matchedFeatureDataArray = [];
    },

    // // Clear the array
    clearPopupArray() {
      this.matchedFeatureDataArray = [];
    },

    // // DEM handler
    async handlerDEM() {
      if (this.dem) {
        this.map.addSource("dem-source", {
          type: "raster",
          url: `mapbox://h-a-s-e-m.dc67jnty`,
          tileSize: 256,
        });

        this.map.addLayer({
          id: "dem",
          type: "raster",
          source: "dem-source",
          paint: {
            //   "raster-opacity": 0.7, // Adjust opacity as needed
          },
        });
      } else {
        // this.clearPopupArray();

        // Remove DEM layer if it exists
        this.removeDEMMapLayer("dem", "dem-source");
        console.log("No DEM layer");
      }

      this.clearPopupArray();
    },

    // // remove dem handler
    removeDEMMapLayer(layerId, sourceId) {
      try {
        if (this.map.getLayer(layerId)) {
          this.map.removeLayer(layerId);
          console.log(`${layerId} layer removed`);
        }
        if (this.map.getSource(sourceId)) {
          this.map.removeSource(sourceId);
        }
      } catch (error) {
        console.error(`Error removing layer ${layerId}:`, error);
      }
    },

    async addMapLayer(sourceId, layerId, layerType, sourceUrl, paint = {}) {
      try {
        //  this.handleLayerChange();

        if (!this.map.getSource(sourceId)) {
          this.map.addSource(sourceId, { type: "vector", url: sourceUrl });
        }

        if (!this.map.getLayer(layerId)) {
          const layerOptions = {
            id: layerId,
            type: layerType,
            source: sourceId,
            paint: paint,
          };

          //   district boundary
          if (layerType === "fill" && layerId === "APAdmin-fill") {
            layerOptions["source-layer"] = "State_Boundaries-1dhh86";
            layerOptions["paint"] = {
              "fill-color": "black",
              "fill-opacity": 0,
            };
          }

          if (layerType === "line" && layerId === "APAdmin-line") {
            layerOptions["source-layer"] = "State_Boundaries-1dhh86";
            layerOptions["paint"] = {
              "line-color": "black",
              "line-width": 1.8,
            };
          }

          // circle boundary
          if (layerType === "fill" && layerId === "circleBoundary-fill") {
            layerOptions["source-layer"] = "circle_boundary-dzf7ni";
            layerOptions["paint"] = {
              "fill-color": "black",
              "fill-opacity": 0,
            };
          }

          if (layerType === "line" && layerId === "circleBoundary-line") {
            layerOptions["source-layer"] = "circle_boundary-dzf7ni";
            layerOptions["paint"] = {
              "line-color": "black",
              "line-width": 1.8,
            };
          }

          // reservoirs
          if (layerType === "fill" && layerId === "reservoirs-fill") {
            layerOptions["source-layer"] = "RESERVOIRS-bam9le";
            layerOptions["paint"] = {
              "fill-color": "black",
              "fill-opacity": 0,
            };
          }

          if (layerType === "line" && layerId === "reservoirs-line") {
            layerOptions["source-layer"] = "RESERVOIRS-bam9le";
            layerOptions["paint"] = {
              "line-color": "black",
              "line-width": 1.8,
            };
          }

          // roads
          if (layerType === "line" && layerId === "roads") {
            layerOptions["source-layer"] = "road-aui73e";
          }

          // settlement
          if (layerType === "circle" && layerId === "settlement") {
            layerOptions["source-layer"] = "sattlement-5bwcpy";
          }

          //   river polygon
          if (layerType === "polygon" && layerId === "polyRiver") {
            layerOptions["source-layer"] = "AR_POLY_River-87tjgw";
          }
          if (layerType === "fill" && layerId === "polyRiver") {
            layerOptions["source-layer"] = "AR_POLY_River-87tjgw";
          }

          if (layerType === "fill" && layerId === "riverBasin-fill") {
            layerOptions["source-layer"] = "basin-data-9vl6xn";
            layerOptions["paint"] = {
              "fill-color": "green",
              "fill-opacity": 0.5,
            };
          }

          if (layerType === "line" && layerId === "riverBasin-line") {
            layerOptions["source-layer"] = "basin-data-9vl6xn";
            layerOptions["paint"] = {
              "line-color": "black",
              "line-width": 1.8,
            };
          }

          // river line
          if (layerType === "line" && layerId === "riverLine") {
            layerOptions["source-layer"] = "AP_attribute_reduced-d208ym";
          }

          this.map.addLayer(layerOptions);
          // console.log(`${layerId} layer added`);
        } else {
          console.log(`${layerId} layer already added`);
        }
      } catch (error) {
        console.error(`Error adding layer ${layerId}:`, error);
      }
    },

    removeMapLayer(layerId, sourceId) {
      try {
        // Check if the layer being removed is the active layer with a popup
        const isRemovingActiveLayer =
          this.map.getLayer(layerId) === this.popup?._container?.parentElement;

        if (this.map.getLayer(layerId)) {
          this.map.removeLayer(layerId);
          console.log(`${layerId} layer removed`);
        }
        if (this.map.getSource(sourceId)) {
          this.map.removeSource(sourceId);
        }

        // Check if a popup is open and remove it if the active layer is being removed
        if (isRemovingActiveLayer) {
          this.popup.remove();
          this.popup = null; // Reset the reference
        }

        // Check if a popup is open and remove it
        if (this.popup) {
          this.popup.remove();
          this.popup = null; // Reset the reference
        }
      } catch (error) {
        console.error(`Error removing layer ${layerId}:`, error);
      }
    },

    // // district admin layer click interaction
    async handlerAdmin() {
      try {
        if (this.APAdmin) {
          await this.addMapLayer(
            "APAdmin",
            "APAdmin-fill",
            "fill",
            `mapbox://h-a-s-e-m.2rhf6ijs`,
            {
              "fill-color": "white", // Use the same fill color as riverBasin
              "fill-opacity": 1,
            }
          );

          await this.addMapLayer(
            "APAdmin",
            "APAdmin-line",
            "line",
            `mapbox://h-a-s-e-m.2rhf6ijs`,
            {
              "line-color": "white", // Use the same line color as riverBasin
              "line-width": 1.8,
            }
          );

          // console.log("APAdmin layers added");
          this.addPopupHandler("APAdmin-fill", "Dist_name", ["Shape_Area"]);
        } else {
          this.clearPopupArray();
          this.removeMapLayer("APAdmin-fill", "APAdmin");
          this.removeMapLayer("APAdmin-line", "APAdmin");
          // console.log("APAdmin layers removed");
        }
      } catch (error) {
        console.error("Error in handlerAdmin:", error);
      }

      this.clearPopupArray();
    },

    // // circle handler
    async handlerCircleBoundary() {
      //   console.log("circle boundary");
      try {
        if (this.circleBoundary) {
          await this.addMapLayer(
            "circleBoundary",
            "circleBoundary-fill",
            "fill",
            `mapbox://h-a-s-e-m.bwtogbal`,
            {
              "fill-color": "blue",
              "fill-opacity": 1,
            }
          );

          await this.addMapLayer(
            "circleBoundary",
            "circleBoundary-line",
            "line",
            `mapbox://h-a-s-e-m.bwtogbal`,
            {
              "line-color": "blue",
              "line-width": 1.8,
            }
          );

          // console.log("Circle layers added");
          this.addPopupHandler("circleBoundary-fill", "Cir_name", [
            "Dist_name",
            "Shape_Area",
          ]);
        } else {
          // this.clearPopupArray();
          this.removeMapLayer("circleBoundary-fill", "circleBoundary");
          this.removeMapLayer("circleBoundary-line", "circleBoundary");
          // console.log("Circle layers removed");
        }
      } catch (error) {
        console.error("Error in handlerCircleBoundary:", error);
      }
      this.clearPopupArray();
    },

    // //  reservoirs
    async handlerReservoirs() {
      console.log("reservoirs");
      try {
        if (this.reservoirs) {
          await this.addMapLayer(
            "reservoirs",
            "reservoirs-fill",
            "fill",
            `mapbox://h-a-s-e-m.8mmbqdyr`,
            {
              "fill-color": "blue",
              "fill-opacity": 0,
            }
          );

          await this.addMapLayer(
            "reservoirs",
            "reservoirs-line",
            "line",
            `mapbox://h-a-s-e-m.8mmbqdyr`,
            {
              "line-color": "black",
              "line-width": 1,
            }
          );

          //  console.log("reservoirs layers added");
          this.addPopupHandler("reservoirs-fill", "DESCR", [
            "DRNP_NAME",
            "Shape_Area",
          ]);
        } else {
          this.clearPopupArray();
          this.removeMapLayer("reservoirs-fill", "reservoirs");
          this.removeMapLayer("reservoirs-line", "reservoirs");
          // console.log("reservoirs layers removed");
        }
      } catch (error) {
        // console.error("Error in handlerReservoirs:", error);
      }
      this.clearPopupArray();
    },

    // //  roads
    async handlerRoads() {
      try {
        if (this.roads) {
          await this.addMapLayer(
            "roads",
            "roads",
            "line",
            `mapbox://h-a-s-e-m.53rg9sux`,
            { "line-color": "red", "line-width": 1.3 }
          );

          //   console.log("Road layer added");
          this.addPopupHandler("roads", "OBJECTID_1", [
            "Ownership",
            "Shape_Leng",
            "status",
            "type",
          ]);
        } else {
          this.clearPopupArray();
          this.removeMapLayer("roads", "roads");
          //   console.log("Roads layer removed");
        }
      } catch (error) {
        //  console.error("Error in handlerRoads:", error);
      }
      this.clearPopupArray();
    },

    //   settlement layer is click effect
    // async handlerSettlement() {
    //   try {
    //     if (this.settlement) {
    //       await this.addMapLayer(
    //         "settlement",
    //         "settlement",
    //         "circle",
    //         `mapbox://h-a-s-e-m.6r6910h4`,
    //         { "circle-color": "red" }
    //       );

    //       //   console.log("settlement layer added ");
    //       this.addPopupHandler("settlement", "Name", []);
    //     } else {
    //       this.removeMapLayer("settlement", "settlement");
    //       //   console.log("Settlement layer removed");
    //     }
    //   } catch (error) {
    //     // console.error("Error in handlerSettlement:", error);
    //   }
    // },

    // // settlement layer with mouse hover effect

    async handlerSettlement() {
      try {
        // Variable to store the current open popup
        let currentPopup = null;

        // Named function for mouseenter event
        const handleMouseEnter = (e) => {
          this.map.getCanvas().style.cursor = "pointer";

          const { Name } = e.features[0].properties;

          const popupContent = `<div style="color:black"><strong>Name:</strong> ${Name}</div>`;

          // Close the current popup if it exists
          if (currentPopup) {
            currentPopup.remove();
          }

          // Create a new popup and store it in the currentPopup variable
          currentPopup = new mapboxgl.Popup()
            .setLngLat(e.lngLat)
            .setHTML(popupContent)
            .addTo(this.map);
        };

        // Named function for mouseleave event
        const handleMouseLeave = () => {
          this.map.getCanvas().style.cursor = "";

          // Close the current popup if it exists
          if (currentPopup) {
            currentPopup.remove();
            currentPopup = null; // Reset the currentPopup variable
          }
        };

        if (this.settlement) {
          await this.addMapLayer(
            "settlement",
            "settlement",
            "circle",
            `mapbox://h-a-s-e-m.6r6910h4`,
            { "circle-color": "red" }
          );

          // Add hover effect
          this.map.on("mouseenter", "settlement", handleMouseEnter);

          // Reset cursor and close popup on mouse leave
          this.map.on("mouseleave", "settlement", handleMouseLeave);
        } else {
          this.removeMapLayer("settlement", "settlement");

          // Remove event listeners
          this.map.off("mouseenter", "settlement", handleMouseEnter);
          this.map.off("mouseleave", "settlement", handleMouseLeave);

          // Close the current popup if it exists
          if (currentPopup) {
            currentPopup.remove();
            currentPopup = null; // Reset the currentPopup variable
          }
        }
      } catch (error) {
        console.error("Error in handlerSettlement:", error);
      }
    },

    // // river
    async handlerRiver() {
      try {
        if (this.polyRiver) {
          await this.addMapLayer(
            "polyRiver",
            "polyRiver",
            "fill",
            `mapbox://h-a-s-e-m.87m54asr`,
            { "fill-color": "blue" }
          );

          // this.addPopupHandler("polyRiver", "DESCR", ["OBJECTID", "Shape_Area", "Shape_Le_1", "Shape_Leng"]);
          this.addPopupHandler("polyRiver", "DESCR", [
            "OBJECTID",
            "DRNP_NAME",
            "Shape_Area",
            "Shape_Leng",
          ]);
        } else {
          this.clearPopupArray();
          this.removeMapLayer("polyRiver", "polyRiver");
          // console.log("Poly River layer removed");
        }
      } catch (error) {
        // console.error("Error in handlerRiver:", error);
      }
      this.clearPopupArray();
    },

    // // river basin
    async handlerRiverBasin() {
      try {
        if (this.riverBasin) {
          await this.addMapLayer(
            "riverBasin",
            "riverBasin-fill",
            "fill",
            `mapbox://h-a-s-e-m.dv71lz3o`,
            { "fill-color": "red", "fill-opacity": 0.2 }
          );

          await this.addMapLayer(
            "riverBasin",
            "riverBasin-line",
            "line",
            `mapbox://h-a-s-e-m.dv71lz3o`,
            { "line-color": "red", "line-width": 1.8 }
          );

          // console.log("River Basin layers added");

          this.addPopupHandler("riverBasin-fill", "Basin_Name", [
            "OBJECTID",
            "Shape_Area",
          ]);
        } else {
          this.clearPopupArray();
          this.removeMapLayer("riverBasin-fill", "riverBasin");
          this.removeMapLayer("riverBasin-line", "riverBasin");
          // console.log("River Basin layers removed");
        }
      } catch (error) {
        // console.error("Error in handlerRiverBasin:", error);
      }
      this.clearPopupArray();
    },

    // // river line
    async handlerRiverLine() {
      try {
        if (this.riverLine) {
          await this.addMapLayer(
            "riverLine",
            "riverLine",
            "line",
            `mapbox://h-a-s-e-m.9fxaxjss`,
            { "line-color": "blue", "line-width": 1 }
          );

          // console.log("River Line layer added")
          // this.addPopupHandler("riverLine", "ID", ["Dist_name"]);
        } else {
          this.clearPopupArray();
          this.removeMapLayer("riverLine", "riverLine");
          //   console.log("River Line layer removed");
        }
      } catch (error) {
        //  console.error("Error in handlerRiverLine:", error);
      }
      this.clearPopupArray();
    },

    // // popup handler
    addPopupHandler() {
      // let currentPopup = null;
      this.map.on("click", async (e) => {
        try {
          // Clear the old data by resetting the array
          this.matchedFeatureDataArray = [];
          const features = await this.map.queryRenderedFeatures(e.point, {
            // layers: [
            //   "APAdmin",
            //   "circleBoundary",
            //   "polyRiver",
            //   "riverBasin",
            //   "reservoirs",
            // ],
          });

          // List of source layers to check
          const sourceLayerList = [
            "APAdmin",
            "circleBoundary",
            "riverBasin",
            "polyRiver",
            "reservoirs",
          ];

          // Iterate through all features
          for (let i = 0; i < features.length; i++) {
            let geoJsonFeature = features[i];

            // Check if the sourceLayer is one of the specified source layers
            if (sourceLayerList.includes(geoJsonFeature.source)) {
              // If the sourceLayer matches, extract and store the data
              let featureData = geoJsonFeature.properties;

              // Filter out properties you don't want to include
              featureData = this.filterProperties(
                featureData,
                geoJsonFeature.source
              );

              // console.log(
              //   `Feature ${i + 1} has a matching source layer: ${
              //     geoJsonFeature.source
              //   }`
              // );

              this.matchedFeatureDataArray.push(featureData);

              // console.log(
              //   "this is unique array ",
              //   this.matchedFeatureDataArray
              // );
            } else {
              // console.log(
              //   `Feature ${i + 1} does not match any specified source layers.`
              // );
            }
          }
        } catch (error) {
          // console.error("Error handling popup:", error);
        }
      });
    },

    // ── Local tileserver helpers ──────────────────────────────────────────────

    /**
     * Build the XYZ tile URL for a local tileserver-gl dataset.
     * During development the Vite proxy rewrites /tiles/* → tileserver port 5000.
     * In production set VITE_TILESERVER_URL to the actual server address.
     */
    tileUrl(datasetId) {
      // In dev, Vite proxies /tiles/* → tileserver at port 5000
      // The tileserver-gl endpoint is /data/{id}/{z}/{x}/{y}.png
      // We proxy /tiles → / so the full path becomes /tiles/data/{id}/{z}/{x}/{y}.png
      if (import.meta.env.DEV) {
        return `/tiles/data/${datasetId}/{z}/{x}/{y}.png`;
      }
      const base = import.meta.env.VITE_TILESERVER_URL || "http://localhost:5000";
      return `${base}/data/${datasetId}/{z}/{x}/{y}.png`;
    },

    addRasterLayer(sourceId, layerId, datasetId) {
      if (!this.map.getSource(sourceId)) {
        this.map.addSource(sourceId, {
          type: "raster",
          tiles: [this.tileUrl(datasetId)],
          tileSize: 256,
        });
      }
      if (!this.map.getLayer(layerId)) {
        this.map.addLayer({
          id: layerId,
          type: "raster",
          source: sourceId,
          paint: { "raster-opacity": 0.85 },
        });
      }
    },

    removeRasterLayer(layerId, sourceId) {
      try {
        if (this.map.getLayer(layerId)) this.map.removeLayer(layerId);
        if (this.map.getSource(sourceId)) this.map.removeSource(sourceId);
      } catch (e) {
        console.error(`Error removing raster layer ${layerId}:`, e);
      }
    },

    handlerDemColorized() {
      if (this.demColorized) {
        this.addRasterLayer("dem-colorized-src", "dem-colorized", "dem_colorized");
      } else {
        this.removeRasterLayer("dem-colorized", "dem-colorized-src");
      }
    },

    handlerSlopePercent() {
      if (this.slopePercent) {
        this.addRasterLayer("slope-percent-src", "slope-percent", "slope_percent");
      } else {
        this.removeRasterLayer("slope-percent", "slope-percent-src");
      }
    },

    handlerSlopeDegree() {
      if (this.slopeDegree) {
        this.addRasterLayer("slope-degree-src", "slope-degree", "slope_degree_full");
      } else {
        this.removeRasterLayer("slope-degree", "slope-degree-src");
      }
    },

    handlerSlope8bit() {
      if (this.slope8bit) {
        this.addRasterLayer("slope-8bit-src", "slope-8bit", "slope_8bit");
      } else {
        this.removeRasterLayer("slope-8bit", "slope-8bit-src");
      }
    },

    handlerAspectMap() {
      if (this.aspectMap) {
        this.addRasterLayer("aspect-map-src", "aspect-map", "aspect_map");
      } else {
        this.removeRasterLayer("aspect-map", "aspect-map-src");
      }
    },

    // // filter array properties
    filterProperties(featureData, sourceLayer) {
      // Add logic to filter out properties based on the source layer
      if (sourceLayer === "circleBoundary") {
        //  exclude property
        delete featureData["Shape_Le_1"];
        delete featureData["Shape_Le_2"];
        delete featureData["Shape_Le_3"];
        delete featureData["OBJECTID_1"];
        delete featureData["OBJECTID"];
      }

      if (sourceLayer === "APAdmin") {
        delete featureData["Shape_Le_1"];
        delete featureData["OBJECTID_1"];
        // delete featureData["OBJECTID"];
      }

      if (sourceLayer === "riverBasin") {
      }

      if (sourceLayer === "polyRiver") {
      }

      return featureData;
    },
  },

  mounted() {
    let accessToken = import.meta.env.VITE_APP_MAP_TOKEN;
    mapboxgl.accessToken = accessToken;

    try {
      const map = new mapboxgl.Map({
        container: this.$refs.mapContainer,
        style: "mapbox://styles/mapbox/streets-v11",
        zoom: 7,
        center: [94.7278, 28.218],
      });

      // Map controllers
      map.addControl(new MapboxStyleSwitcherControl(), "bottom-right");
      // Apply custom styling for the layer names (blue color)
      const styleSwitcherContainer = document.querySelector(
        ".mapboxgl-ctrl-group.mapboxgl-ctrl"
      );
      styleSwitcherContainer.style.color = "black";

      map.addControl(new mapboxgl.NavigationControl(), "top-left");
      map.addControl(new mapboxgl.ScaleControl(), "bottom-left");
      map.addControl(new mapboxgl.GeolocateControl(), "top-left");
      // map.addControl(new InspectControl(), "top-left");
      const inspectControlContainer = document.querySelector(
        ".mapbox-ctrl-inspect-popup"
      );

      map.addControl(new RulerControl(), "top-left");

      //  // Update zoom level on zoom change
      map.on("zoom", () => {
        this.currentZoomLevel = this.map.getZoom();
        // console.log("Current Zoom Level:", this.currentZoomLevel);
      });

      map.on("ruler.on", () => console.log("Ruler activated"));
      map.on("ruler.off", () => console.log("Ruler deactivated"));

      //   // with compact view and default styles (streets and satellite)
      //   map.addControl(new StylesControl({ compact: true }), "top-left");
      // map.addControl(new MapboxStyleSwitcherControl(), "top-left");
      // Apply custom styling for the layer names (blue color)
      const styleSwitcherContainer2 = document.querySelector(
        ".mapboxgl-ctrl-group.mapboxgl-ctrl"
      );
      styleSwitcherContainer2.style.color = "black";

      // map export
      map.addControl(new MapboxExportControl(), "top-left");

      this.map = map;
    } catch (error) {
      console.error("Map initialization error:", error);
    }
  },

  watch: {
    polyRiver: "handlerRiver",
    APAdmin: "handlerAdmin",
    riverBasin: "handlerRiverBasin",
    riverLine: "handlerRiverLine",
    circleBoundary: "handlerCircleBoundary",
    reservoirs: "handlerReservoirs",
    roads: "handlerRoads",
    settlement: "handlerSettlement",
    dem: "handlerDEM",
    demColorized: "handlerDemColorized",
    slopePercent: "handlerSlopePercent",
    slopeDegree: "handlerSlopeDegree",
    slope8bit: "handlerSlope8bit",
    aspectMap: "handlerAspectMap",
  },
};
</script>

<style lang="scss">
/* ── Map wrapper fills the remaining space after sidebar ── */
.map-wrapper {
  position: relative;
  flex: 1;
  height: 100%;
  overflow: hidden;
  background: #0b1e3f;
}

.map-container {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* ── Zoom indicator ── */
.zoom-indicator {
  position: absolute;
  bottom: 28px;
  left: 12px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 11px;
  color: #334155;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  z-index: 10;
}

/* ── Feature popup ── */
.feature-popup {
  position: absolute;
  top: 80px;
  left: 80px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  min-width: 260px;
  max-width: 340px;
  max-height: 320px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 20;
}

.popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: #0b1e3f;
  cursor: move;
  flex-shrink: 0;
}

.popup-header-left {
  display: flex;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.9);
}

.popup-close {
  background: none;
  border: none;
  cursor: pointer;
  color: rgba(255,255,255,0.6);
  padding: 0;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}

.popup-close:hover { color: #fff; }

.popup-body {
  overflow-y: auto;
  padding: 10px 14px;
  font-size: 12px;
}

.popup-body::-webkit-scrollbar { width: 4px; }
.popup-body::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }

.popup-row {
  display: flex;
  gap: 8px;
  padding: 3px 0;
  border-bottom: 1px solid #f8fafc;
}

.popup-key {
  font-weight: 600;
  color: #475569;
  min-width: 90px;
  flex-shrink: 0;
}

.popup-val {
  color: #0f172a;
  word-break: break-word;
}

.popup-divider {
  border-top: 1px solid #e2e8f0;
  margin: 6px 0;
}

/* ── Layer panel ── */
.layer-panel {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 200px;
  background: rgba(11, 30, 63, 0.92);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0,0,0,0.3);
  z-index: 10;
  max-height: calc(100vh - 100px);
  display: flex;
  flex-direction: column;
}

.layer-panel-header {
  display: flex;
  align-items: center;
  padding: 12px 14px 10px;
  font-size: 12px;
  font-weight: 700;
  color: rgba(255,255,255,0.9);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  flex-shrink: 0;
}

.layer-panel-body {
  overflow-y: auto;
  padding: 8px 10px 12px;
  flex: 1;
}

.layer-panel-body::-webkit-scrollbar { width: 3px; }
.layer-panel-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }

.layer-section-label {
  font-size: 9px;
  font-weight: 700;
  color: rgba(255,255,255,0.35);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 4px 4px 2px;
}

/* Override Vuetify switch label color inside dark panel */
.layer-panel-body .v-label {
  color: rgba(255,255,255,0.8) !important;
  font-size: 12px !important;
  opacity: 1 !important;
}

.layer-panel-body .v-switch {
  margin-bottom: 0 !important;
}

.mdi-exclamation {
  padding: 3px !important;
  border: 1px solid rgba(255,255,255,0.4) !important;
  border-radius: 50% !important;
  color: rgba(255,255,255,0.6) !important;
}

.mdi-exclamation:hover {
  color: #5CBBF6 !important;
  cursor: pointer !important;
  border-color: #5CBBF6 !important;
}

/* Mapbox popup override */
.mapbox-ctrl-inspect-popup {
  position: absolute;
  padding: 8px;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  font-family: sans-serif;
  white-space: nowrap;
  transform: translate(-50%, 5px);
  color: #0f172a;
}
</style>
