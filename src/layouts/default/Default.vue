<template>
  <div class="homepage">

    <!-- ═══ UNIFIED STICKY HEADER ═══ -->
    <header class="site-header" :class="{ 'site-header--scrolled': navScrolled }">

      <!-- Top row: logo + title + emblems -->
      <div class="site-header-top">
        <div class="site-header-brand">
          <img src="../../assets/images/image.png" alt="APSAC Logo" class="site-header-logo" />
          <div class="site-header-text">
            <span class="site-header-title">Arunachal Pradesh Drainage Information System (APDIS)</span>
            <span class="site-header-sub">Arunachal Pradesh Space Application Centre (APSAC) &nbsp;·&nbsp; Department of Science &amp; Technology, GoAP</span>
          </div>
        </div>
        <div class="site-header-emblems">
          <img src="../../assets/images/g20.png" alt="G20" class="site-header-emblem" />
          <img src="../../assets/images/gatishakti.png" alt="GatiShakti" class="site-header-emblem site-header-emblem--wide" />
        </div>
      </div>

      <!-- Bottom row: nav links + sign in -->
      <div class="site-header-nav">
        <nav class="site-nav-links">
          <a href="#home"     class="nav-link" @click.prevent="scrollTo('home')">Home</a>
          <a href="#about"    class="nav-link" @click.prevent="scrollTo('about')">About</a>
          <a href="#features" class="nav-link" @click.prevent="scrollTo('features')">Features</a>
          <a href="#layers"   class="nav-link" @click.prevent="scrollTo('layers')">Data Layers</a>
          <a href="#contact"  class="nav-link" @click.prevent="scrollTo('contact')">Contact</a>
        </nav>
        <div class="site-nav-actions">
          <RouterLink to="/login">
            <button class="btn-login">
              <v-icon icon="mdi-login-variant" size="15" class="mr-1" />
              Sign In
            </button>
          </RouterLink>
        </div>
      </div>

    </header>

    <!-- ═══ HERO ═══ -->
    <section id="home" class="hero-section">
      <div class="hero-bg">
        <div class="hero-overlay"></div>
        <div class="hero-carousel">
          <div
            v-for="(img, i) in heroImages"
            :key="i"
            class="hero-slide"
            :class="{ 'hero-slide--active': heroIndex === i }"
            :style="{ backgroundImage: `url(${img})` }"
          />
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">
          <v-icon icon="mdi-map-marker-check" size="14" class="mr-1" />
          Government of Arunachal Pradesh
        </div>
        <h1 class="hero-title">
          Arunachal Pradesh<br />
          <span class="hero-title-accent">Drainage Information</span><br />
          System
        </h1>
        <p class="hero-desc">
          A comprehensive geospatial platform for drainage monitoring, river basin analysis,
          terrain assessment, and water resource management across Arunachal Pradesh.
        </p>
        <div class="hero-actions">
          <RouterLink to="/login">
            <button class="btn-hero-primary">
              Access Dashboard
              <v-icon icon="mdi-arrow-right" size="18" class="ml-2" />
            </button>
          </RouterLink>
          <a href="#about" @click.prevent="scrollTo('about')">
            <button class="btn-hero-secondary">Learn More</button>
          </a>
        </div>
        <div class="hero-stats">
          <div class="hero-stat" v-for="s in stats" :key="s.label">
            <span class="hero-stat-value">{{ s.value }}</span>
            <span class="hero-stat-label">{{ s.label }}</span>
          </div>
        </div>
      </div>
      <div class="hero-scroll-hint" @click="scrollTo('about')">
        <v-icon icon="mdi-chevron-double-down" size="22" />
      </div>
    </section>

    <!-- ═══ ABOUT ═══ -->
    <section id="about" class="section section--light">
      <div class="section-inner">
        <div class="section-tag">About APDIS</div>
        <h2 class="section-title">What is APDIS?</h2>
        <p class="section-lead">
          The Arunachal Pradesh Drainage Information System (APDIS) is a state-of-the-art
          geospatial platform developed by the Arunachal Pradesh Space Application Centre (APSAC)
          under the Department of Science &amp; Technology, Government of Arunachal Pradesh.
        </p>
        <div class="about-grid">
          <div class="about-card" v-for="item in aboutItems" :key="item.title">
            <div class="about-card-icon" :style="{ background: item.bg }">
              <v-icon :icon="item.icon" size="22" :color="item.color" />
            </div>
            <h3 class="about-card-title">{{ item.title }}</h3>
            <p class="about-card-desc">{{ item.desc }}</p>
          </div>
        </div>
        <div class="about-logos">
          <img src="../../assets/images/image.png" alt="APSAC" class="about-logo" />
          <img src="../../assets/images/g20.png" alt="G20" class="about-logo" />
          <img src="../../assets/images/gatishakti.png" alt="GatiShakti" class="about-logo about-logo--wide" />
        </div>
      </div>
    </section>

    <!-- ═══ FEATURES ═══ -->
    <section id="features" class="section section--dark">
      <div class="section-inner">
        <div class="section-tag section-tag--light">Platform Features</div>
        <h2 class="section-title section-title--light">Powerful GIS Capabilities</h2>
        <p class="section-lead section-lead--light">
          APDIS integrates cutting-edge geospatial technologies to deliver actionable insights
          for drainage management and water resource planning.
        </p>
        <div class="features-grid">
          <div class="feature-card" v-for="f in features" :key="f.title">
            <div class="feature-card-icon">
              <v-icon :icon="f.icon" size="26" color="white" />
            </div>
            <h3 class="feature-card-title">{{ f.title }}</h3>
            <p class="feature-card-desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ DATA LAYERS ═══ -->
    <section id="layers" class="section section--light">
      <div class="section-inner">
        <div class="section-tag">Data Layers</div>
        <h2 class="section-title">Available Geospatial Layers</h2>
        <p class="section-lead">
          APDIS provides access to a rich collection of spatial datasets covering administrative
          boundaries, hydrological features, and terrain analysis layers.
        </p>
        <div class="layers-grid">
          <div class="layer-card" v-for="layer in dataLayers" :key="layer.name">
            <div class="layer-card-header" :style="{ background: layer.gradient }">
              <v-icon :icon="layer.icon" size="28" color="white" />
            </div>
            <div class="layer-card-body">
              <h3 class="layer-card-title">{{ layer.name }}</h3>
              <p class="layer-card-desc">{{ layer.desc }}</p>
              <div class="layer-card-tags">
                <span class="layer-tag" v-for="t in layer.tags" :key="t">{{ t }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ CTA ═══ -->
    <section class="cta-section">
      <div class="cta-inner">
        <v-icon icon="mdi-map-search-outline" size="48" color="rgba(255,255,255,0.3)" class="mb-4" />
        <h2 class="cta-title">Ready to explore the data?</h2>
        <p class="cta-desc">Sign in to access the full APDIS dashboard with interactive maps, layer controls, and analytical tools.</p>
        <RouterLink to="/login">
          <button class="btn-cta">
            Get Started
            <v-icon icon="mdi-arrow-right" size="18" class="ml-2" />
          </button>
        </RouterLink>
      </div>
    </section>

    <!-- ═══ CONTACT ═══ -->
    <section id="contact" class="section section--light">
      <div class="section-inner">
        <div class="section-tag">Contact</div>
        <h2 class="section-title">Get in Touch</h2>
        <div class="contact-grid">
          <div class="contact-info">
            <div class="contact-block" v-for="c in contactInfo" :key="c.label">
              <div class="contact-icon">
                <v-icon :icon="c.icon" size="20" color="#1867C0" />
              </div>
              <div>
                <p class="contact-label">{{ c.label }}</p>
                <p class="contact-value">{{ c.value }}</p>
              </div>
            </div>
          </div>
          <div class="contact-links">
            <h3 class="contact-links-title">Important Links</h3>
            <ul class="link-list">
              <li v-for="link in importantLinks" :key="link.label">
                <a :href="link.url" target="_blank" class="ext-link">
                  <v-icon icon="mdi-open-in-new" size="13" class="mr-1" />
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ FOOTER ═══ -->
    <footer class="home-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <img src="../../assets/images/image.png" alt="APDIS" class="footer-logo" />
          <div>
            <p class="footer-brand-name">APDIS</p>
            <p class="footer-brand-sub">Arunachal Pradesh Drainage Information System</p>
          </div>
        </div>
        <div class="footer-copy">
          <p>© {{ new Date().getFullYear() }} Arunachal Pradesh Space Application Centre (APSAC), Government of Arunachal Pradesh.</p>
          <div class="footer-links">
            <span class="footer-link">Website Policies</span>
            <span class="footer-sep">·</span>
            <span class="footer-link">Disclaimer</span>
            <span class="footer-sep">·</span>
            <span class="footer-link">Terms &amp; Conditions</span>
          </div>
        </div>
      </div>
    </footer>

  </div>
</template>

<script>
import { RouterLink } from "vue-router";
import carousel1 from "@/assets/images/carouselsImage/carousel1.jpg";
import carousel2 from "@/assets/images/carouselsImage/carousel2.png";
import carousel3 from "@/assets/images/carouselsImage/carousel3.jpg";

export default {
  components: { RouterLink },

  data() {
    return {
      heroIndex: 0,
      heroTimer: null,
      navScrolled: false,
      heroImages: [carousel1, carousel2, carousel3],

      stats: [
        { value: "25+", label: "Districts Covered" },
        { value: "5", label: "Terrain Layers" },
        { value: "10+", label: "Data Layers" },
        { value: "Real-time", label: "Map Updates" },
      ],

      aboutItems: [
        {
          icon: "mdi-satellite-variant",
          title: "Remote Sensing",
          desc: "Leverages satellite imagery and remote sensing data for accurate spatial analysis of drainage networks.",
          bg: "#eff6ff", color: "#1867C0",
        },
        {
          icon: "mdi-water-outline",
          title: "Hydrological Analysis",
          desc: "Comprehensive river basin delineation, watershed analysis, and drainage pattern mapping.",
          bg: "#f0fdf4", color: "#16a34a",
        },
        {
          icon: "mdi-terrain",
          title: "Terrain Assessment",
          desc: "DEM-based slope, aspect, and elevation analysis for terrain characterization across the state.",
          bg: "#fdf4ff", color: "#9333ea",
        },
        {
          icon: "mdi-map-legend",
          title: "Spatial Data Management",
          desc: "Centralized repository for administrative boundaries, infrastructure, and environmental datasets.",
          bg: "#fff7ed", color: "#ea580c",
        },
      ],

      features: [
        { icon: "mdi-map-outline", title: "Interactive Map Viewer", desc: "Explore spatial data with pan, zoom, and layer toggle controls powered by Mapbox GL." },
        { icon: "mdi-layers-triple-outline", title: "Multi-layer Support", desc: "Toggle administrative, hydrological, and terrain layers independently with real-time rendering." },
        { icon: "mdi-ruler", title: "Distance Measurement", desc: "Built-in ruler tool for measuring distances and areas directly on the map." },
        { icon: "mdi-download-outline", title: "Map Export", desc: "Export map views as high-resolution images in multiple formats for reports and presentations." },
        { icon: "mdi-information-outline", title: "Feature Inspection", desc: "Click any feature to view detailed attribute information in a draggable popup panel." },
        { icon: "mdi-account-group-outline", title: "User Management", desc: "Role-based access control with admin and user roles for secure data access." },
      ],

      dataLayers: [
        {
          icon: "mdi-map-marker-radius-outline",
          name: "District Boundary",
          desc: "Administrative district boundaries of Arunachal Pradesh with attribute data.",
          tags: ["Administrative", "Vector"],
          gradient: "linear-gradient(135deg, #1867C0, #0d4fa0)",
        },
        {
          icon: "mdi-circle-outline",
          name: "Circle Boundary",
          desc: "Sub-district circle boundaries for detailed administrative mapping.",
          tags: ["Administrative", "Vector"],
          gradient: "linear-gradient(135deg, #0891b2, #0e7490)",
        },
        {
          icon: "mdi-waves",
          name: "River Network",
          desc: "Polygon and line representations of major rivers and drainage channels.",
          tags: ["Hydrology", "Vector"],
          gradient: "linear-gradient(135deg, #2563eb, #1d4ed8)",
        },
        {
          icon: "mdi-water",
          name: "River Basin",
          desc: "Delineated river basins and watershed boundaries across the state.",
          tags: ["Hydrology", "Vector"],
          gradient: "linear-gradient(135deg, #059669, #047857)",
        },
        {
          icon: "mdi-image-filter-hdr",
          name: "DEM Colorized",
          desc: "Colorized Digital Elevation Model showing elevation variation across terrain.",
          tags: ["Terrain", "Raster"],
          gradient: "linear-gradient(135deg, #7c3aed, #6d28d9)",
        },
        {
          icon: "mdi-slope-uphill",
          name: "Slope Analysis",
          desc: "Slope maps in degrees and percentage for terrain characterization.",
          tags: ["Terrain", "Raster"],
          gradient: "linear-gradient(135deg, #d97706, #b45309)",
        },
        {
          icon: "mdi-compass-outline",
          name: "Aspect Map",
          desc: "Terrain aspect showing the direction of maximum slope for each cell.",
          tags: ["Terrain", "Raster"],
          gradient: "linear-gradient(135deg, #dc2626, #b91c1c)",
        },
        {
          icon: "mdi-road-variant",
          name: "Roads & Settlement",
          desc: "Road network and settlement point data for infrastructure mapping.",
          tags: ["Infrastructure", "Vector"],
          gradient: "linear-gradient(135deg, #475569, #334155)",
        },
      ],

      contactInfo: [
        { icon: "mdi-office-building-outline", label: "Organisation", value: "Arunachal Pradesh Space Application Centre (APSAC)" },
        { icon: "mdi-map-marker-outline", label: "Address", value: "Department of Science & Technology, Itanagar, Arunachal Pradesh" },
        { icon: "mdi-web", label: "Website", value: "www.srsac.arunachal.gov.in" },
      ],

      importantLinks: [
        { label: "Arunachal Pradesh Space Application Centre", url: "https://www.srsac.arunachal.gov.in/" },
        { label: "PM GatiShakti Portal", url: "https://pmgatishakti.gov.in/" },
        { label: "Government of Arunachal Pradesh", url: "https://arunachalpradesh.gov.in/" },
        { label: "North Eastern Space Applications Centre (NESAC)", url: "https://nesac.gov.in/" },
        { label: "Indian Institute of Remote Sensing (IIRS)", url: "https://www.iirs.gov.in/" },
      ],
    };
  },

  mounted() {
    this.heroTimer = setInterval(() => {
      this.heroIndex = (this.heroIndex + 1) % this.heroImages.length;
    }, 4500);
    this._onScroll = () => { this.navScrolled = window.scrollY > 10; };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  },

  beforeUnmount() {
    clearInterval(this.heroTimer);
    window.removeEventListener('scroll', this._onScroll);
  },

  methods: {
    scrollTo(id) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    },
  },
};
</script>

<style scoped>
/* ═══ RESET & BASE ═══ */
.homepage {
  font-family: 'Roboto', sans-serif;
  color: #0f172a;
  overflow-x: hidden;
}

/* ═══ UNIFIED STICKY HEADER ═══ */
.site-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: linear-gradient(135deg, #0b1e3f 0%, #1a3a6b 50%, #0d2d5e 100%);
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.3);
  transition: box-shadow 0.3s;
}

.site-header--scrolled {
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
}

/* Top row: logo + title + emblems */
.site-header-top {
  max-width: 1280px;
  margin: 0 auto;
  padding: 14px 24px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.site-header-brand {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 0;
}

.site-header-logo {
  width: 68px;
  height: 68px;
  object-fit: contain;
  filter: brightness(0) invert(1);
  opacity: 0.92;
  flex-shrink: 0;
}

.site-header-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.site-header-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.site-header-sub {
  font-size: 0.8rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.68);
  line-height: 1.4;
}

.site-header-emblems {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0;
}

.site-header-emblem {
  height: 48px;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
  opacity: 0.82;
}

.site-header-emblem--wide {
  height: 40px;
}

/* Bottom row: nav links + sign in */
.site-header-nav {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.site-nav-links {
  display: flex;
  align-items: center;
  gap: 2px;
}

.nav-link {
  padding: 5px 14px;
  font-size: 0.85rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  border-radius: 6px;
  transition: color 0.2s, background 0.2s;
  white-space: nowrap;
}

.nav-link:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

.site-nav-actions {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.btn-login {
  display: inline-flex;
  align-items: center;
  padding: 8px 20px;
  background: #1867C0;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(24,103,192,0.4);
}

.btn-login:hover {
  background: #1558a8;
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(24,103,192,0.5);
}

/* ═══ HERO ═══ */
.hero-section {
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(11,30,63,0.88) 0%, rgba(11,30,63,0.65) 60%, rgba(11,30,63,0.5) 100%);
  z-index: 1;
}

.hero-carousel {
  position: absolute;
  inset: 0;
}

.hero-slide {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  opacity: 0;
  transition: opacity 1.2s ease;
}

.hero-slide--active {
  opacity: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  width: 100%;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(24,103,192,0.25);
  border: 1px solid rgba(24,103,192,0.4);
  color: #93c5fd;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 5px 14px;
  border-radius: 20px;
  margin-bottom: 20px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.hero-title {
  font-size: clamp(2rem, 5vw, 3.6rem);
  font-weight: 800;
  color: #ffffff;
  line-height: 1.15;
  margin-bottom: 20px;
  max-width: 700px;
}

.hero-title-accent {
  color: #5CBBF6;
}

.hero-desc {
  font-size: 1rem;
  color: rgba(255,255,255,0.72);
  line-height: 1.7;
  max-width: 560px;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 48px;
}

.btn-hero-primary {
  display: inline-flex;
  align-items: center;
  padding: 13px 28px;
  background: #1867C0;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 4px 20px rgba(24,103,192,0.45);
}

.btn-hero-primary:hover {
  background: #1558a8;
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(24,103,192,0.55);
}

.btn-hero-secondary {
  display: inline-flex;
  align-items: center;
  padding: 13px 28px;
  background: rgba(255,255,255,0.1);
  color: white;
  border: 1.5px solid rgba(255,255,255,0.3);
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  backdrop-filter: blur(4px);
}

.btn-hero-secondary:hover {
  background: rgba(255,255,255,0.18);
  border-color: rgba(255,255,255,0.5);
}

.hero-stats {
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
}

.hero-stat {
  display: flex;
  flex-direction: column;
}

.hero-stat-value {
  font-size: 1.6rem;
  font-weight: 800;
  color: #5CBBF6;
  line-height: 1;
}

.hero-stat-label {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.55);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-top: 4px;
}

.hero-scroll-hint {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  color: rgba(255,255,255,0.4);
  cursor: pointer;
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(8px); }
}

/* ═══ SECTIONS ═══ */
.section {
  padding: 80px 0;
}

.section--light {
  background: #f8fafc;
}

.section--dark {
  background: #0b1e3f;
}

.section-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.section-tag {
  display: inline-block;
  background: #eff6ff;
  color: #1867C0;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 14px;
}

.section-tag--light {
  background: rgba(255,255,255,0.1);
  color: #93c5fd;
}

.section-title {
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 16px;
  line-height: 1.2;
}

.section-title--light { color: #ffffff; }

.section-lead {
  font-size: 1rem;
  color: #64748b;
  line-height: 1.7;
  max-width: 680px;
  margin-bottom: 48px;
}

.section-lead--light { color: rgba(255,255,255,0.65); }

/* ═══ ABOUT ═══ */
.about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 48px;
}

.about-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 24px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.about-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.08);
}

.about-card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.about-card-title {
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 8px;
}

.about-card-desc {
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.6;
}

.about-logos {
  display: flex;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
}

.about-logo {
  height: 52px;
  width: auto;
  object-fit: contain;
  opacity: 0.75;
  filter: grayscale(20%);
  transition: opacity 0.2s;
}

.about-logo--wide { height: 44px; }
.about-logo:hover { opacity: 1; }

/* ═══ FEATURES ═══ */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.feature-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  padding: 28px 24px;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
}

.feature-card:hover {
  background: rgba(255,255,255,0.09);
  border-color: rgba(24,103,192,0.4);
  transform: translateY(-3px);
}

.feature-card-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(135deg, #1867C0, #5CBBF6);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}

.feature-card-title {
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 8px;
}

.feature-card-desc {
  font-size: 0.84rem;
  color: rgba(255,255,255,0.6);
  line-height: 1.6;
}

/* ═══ DATA LAYERS ═══ */
.layers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

.layer-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
}

.layer-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.1);
}

.layer-card-header {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.layer-card-body {
  padding: 18px 20px;
}

.layer-card-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 6px;
}

.layer-card-desc {
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.5;
  margin-bottom: 12px;
}

.layer-card-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.layer-tag {
  background: #f1f5f9;
  color: #475569;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 6px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

/* ═══ CTA ═══ */
.cta-section {
  background: linear-gradient(135deg, #1867C0 0%, #0d4fa0 60%, #0a3d7a 100%);
  padding: 80px 24px;
  text-align: center;
}

.cta-inner {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cta-title {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 14px;
}

.cta-desc {
  font-size: 0.95rem;
  color: rgba(255,255,255,0.72);
  line-height: 1.7;
  margin-bottom: 32px;
}

.btn-cta {
  display: inline-flex;
  align-items: center;
  padding: 14px 36px;
  background: #ffffff;
  color: #1867C0;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}

.btn-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(0,0,0,0.3);
}

/* ═══ CONTACT ═══ */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

@media (max-width: 768px) {
  .contact-grid { grid-template-columns: 1fr; }
}

.contact-block {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 24px;
}

.contact-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: #eff6ff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-label {
  font-size: 0.75rem;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin: 0 0 3px;
}

.contact-value {
  font-size: 0.88rem;
  color: #334155;
  margin: 0;
  line-height: 1.5;
}

.contact-links-title {
  font-size: 1rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 16px;
}

.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ext-link {
  display: inline-flex;
  align-items: center;
  font-size: 0.85rem;
  color: #1867C0;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.ext-link:hover {
  color: #0d4fa0;
  text-decoration: underline;
}

/* ═══ FOOTER ═══ */
.home-footer {
  background: #0b1e3f;
  padding: 32px 24px;
}

.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-logo {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: contain;
}

.footer-brand-name {
  font-size: 0.9rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 1.5px;
  margin: 0;
  line-height: 1.2;
}

.footer-brand-sub {
  font-size: 0.68rem;
  color: rgba(255,255,255,0.45);
  margin: 0;
}

.footer-copy {
  text-align: right;
}

.footer-copy p {
  font-size: 0.75rem;
  color: rgba(255,255,255,0.4);
  margin: 0 0 6px;
}

.footer-links {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

.footer-link {
  font-size: 0.72rem;
  color: rgba(255,255,255,0.35);
  cursor: pointer;
  transition: color 0.2s;
}

.footer-link:hover { color: rgba(255,255,255,0.7); }

.footer-sep {
  font-size: 0.72rem;
  color: rgba(255,255,255,0.2);
}

@media (max-width: 768px) {
  .footer-inner { flex-direction: column; align-items: flex-start; }
  .footer-copy { text-align: left; }
  .footer-links { justify-content: flex-start; }
  .hero-stats { gap: 20px; }

  /* Header responsive */
  .site-header-title { font-size: 0.9rem; white-space: normal; }
  .site-header-sub { display: none; }
  .site-header-emblems { display: none; }
  .site-header-logo { width: 48px; height: 48px; }
  .site-header-top { padding: 10px 16px 8px; }
  .site-header-nav { padding: 0 16px; }
  .site-nav-links { gap: 0; overflow-x: auto; }
  .nav-link { padding: 5px 10px; font-size: 0.78rem; }
}
</style>
