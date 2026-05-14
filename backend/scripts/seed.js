/**
 * seed.js
 * Seeds the database with:
 *  - A default admin user
 *  - Layer records from the MBTiles data folder
 */

require("dotenv").config();
const path = require("path");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const Database = require("better-sqlite3");

const DB_PATH = path.resolve(__dirname, "..", process.env.DATABASE_PATH || "./database/apdis.db");
const MBTILES_PATH = process.env.MBTILES_DATA_PATH ||
  "D:/INDIA Project/APDIS/APDIS/front-end/tileserver-mbtiles/tileserver-mbtiles/data";

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

// ─── Seed admin user ─────────────────────────────────────────────────────────

const existingAdmin = db.prepare("SELECT id FROM users WHERE email = ?").get("admin@apdis.gov.in");

if (!existingAdmin) {
  const hashedPassword = bcrypt.hashSync("Admin@1234", 12);
  db.prepare(`
    INSERT INTO users (name, email, phone, password, department, designation, roles)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    "System Administrator",
    "admin@apdis.gov.in",
    "9999999999",
    hashedPassword,
    "Arunachal Pradesh Space Application Centre",
    "Scientist-SC",
    "admin"
  );
  console.log("✅ Admin user created: admin@apdis.gov.in / Admin@1234");
} else {
  console.log("ℹ️  Admin user already exists, skipping.");
}

// ─── Seed layer records from MBTiles folder ──────────────────────────────────

const TILESERVER_BASE = process.env.TILESERVER_URL || "http://localhost:5000";

// Human-readable names for each MBTiles file
const layerMeta = {
  "aspect_map.mbtiles": {
    name: "Aspect Map",
    description: "Terrain aspect map showing the direction of the steepest slope for Arunachal Pradesh.",
    tile_url: `${TILESERVER_BASE}/aspect_map/{z}/{x}/{y}.png`,
  },
  "dem_colorized.mbtiles": {
    name: "DEM Colorized",
    description: "Colorized Digital Elevation Model (DEM) for Arunachal Pradesh.",
    tile_url: `${TILESERVER_BASE}/dem_colorized/{z}/{x}/{y}.png`,
  },
  "slope_8bit_mbtiles.mbtiles": {
    name: "Slope (8-bit)",
    description: "8-bit slope raster layer for Arunachal Pradesh.",
    tile_url: `${TILESERVER_BASE}/slope_8bit_mbtiles/{z}/{x}/{y}.png`,
  },
  "slope_degree_8bit_full.mbtiles": {
    name: "Slope (Degree)",
    description: "Slope in degrees (8-bit full range) for Arunachal Pradesh.",
    tile_url: `${TILESERVER_BASE}/slope_degree_8bit_full/{z}/{x}/{y}.png`,
  },
  "slope_percent.mbtiles": {
    name: "Slope (%)",
    description: "Slope expressed as percentage for Arunachal Pradesh.",
    tile_url: `${TILESERVER_BASE}/slope_percent/{z}/{x}/{y}.png`,
  },
};

if (fs.existsSync(MBTILES_PATH)) {
  const files = fs.readdirSync(MBTILES_PATH).filter((f) => f.endsWith(".mbtiles"));

  const insertLayer = db.prepare(`
    INSERT OR REPLACE INTO layers (name, filename, filepath, size_bytes, description, tile_url, metadata, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `);

  for (const file of files) {
    const fullPath = path.join(MBTILES_PATH, file);
    const stats = fs.statSync(fullPath);
    const meta = layerMeta[file] || {
      name: file.replace(".mbtiles", "").replace(/_/g, " "),
      description: `MBTiles layer: ${file}`,
      tile_url: `${TILESERVER_BASE}/${file.replace(".mbtiles", "")}/{z}/{x}/{y}.png`,
    };

    insertLayer.run(
      meta.name,
      file,
      fullPath,
      stats.size,
      meta.description,
      meta.tile_url,
      JSON.stringify({ source: "mbtiles", path: fullPath })
    );

    console.log(`✅ Layer seeded: ${meta.name} (${(stats.size / 1024 / 1024).toFixed(1)} MB)`);
  }
} else {
  console.warn(`⚠️  MBTiles path not found: ${MBTILES_PATH}`);
  console.warn("   Seeding sample layer records instead.");

  // Insert sample records so the API still works
  const sampleLayers = Object.entries(layerMeta);
  const insertLayer = db.prepare(`
    INSERT OR IGNORE INTO layers (name, filename, filepath, size_bytes, description, tile_url, metadata)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  for (const [filename, meta] of sampleLayers) {
    insertLayer.run(
      meta.name,
      filename,
      path.join(MBTILES_PATH, filename),
      0,
      meta.description,
      meta.tile_url,
      JSON.stringify({ source: "mbtiles" })
    );
    console.log(`✅ Sample layer record: ${meta.name}`);
  }
}

console.log("\n✅ Seeding complete.");
db.close();
