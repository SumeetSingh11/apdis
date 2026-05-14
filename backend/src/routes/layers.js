/**
 * routes/layers.js
 * Layer management routes:
 *   GET  /api/layers          - List all layers
 *   GET  /api/layers/:id      - Get single layer details
 *   GET  /api/layers/tiles/:filename/:z/:x/:y  - Serve tile from MBTiles
 */

const express = require("express");
const path = require("path");
const fs = require("fs");
const db = require("../db");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

const MBTILES_PATH =
  process.env.MBTILES_DATA_PATH ||
  "D:/INDIA Project/APDIS/APDIS/front-end/tileserver-mbtiles/tileserver-mbtiles/data";

// ─── GET /api/layers ─────────────────────────────────────────────────────────

router.get("/layers", authenticate, (req, res) => {
  const layers = db
    .prepare(
      `SELECT id, name, filename, size_bytes, description, tile_url, metadata, created_at, updated_at
       FROM layers
       ORDER BY name ASC`
    )
    .all();

  // Parse metadata JSON and add file existence check
  const enriched = layers.map((layer) => {
    let meta = {};
    try {
      meta = JSON.parse(layer.metadata || "{}");
    } catch (_) {}

    const filePath = path.join(MBTILES_PATH, layer.filename);
    const fileExists = fs.existsSync(filePath);

    return {
      ...layer,
      metadata: meta,
      file_exists: fileExists,
      size_mb: layer.size_bytes
        ? (layer.size_bytes / 1024 / 1024).toFixed(2)
        : null,
    };
  });

  return res.json({ layers: enriched, total: enriched.length });
});

// ─── GET /api/layers/:id ─────────────────────────────────────────────────────

router.get("/layers/:id", authenticate, (req, res) => {
  const { id } = req.params;

  const layer = db
    .prepare(
      `SELECT id, name, filename, filepath, size_bytes, description, tile_url, metadata, created_at, updated_at
       FROM layers WHERE id = ?`
    )
    .get(id);

  if (!layer) {
    return res.status(404).json({ message: "Layer not found." });
  }

  let meta = {};
  try {
    meta = JSON.parse(layer.metadata || "{}");
  } catch (_) {}

  const fileExists = fs.existsSync(layer.filepath);

  return res.json({
    layer: {
      ...layer,
      metadata: meta,
      file_exists: fileExists,
      size_mb: layer.size_bytes
        ? (layer.size_bytes / 1024 / 1024).toFixed(2)
        : null,
    },
  });
});

// ─── GET /api/layers/tiles/:filename/:z/:x/:y ─────────────────────────────────
// Serves individual tiles directly from MBTiles files.
// This is an alternative to running a separate tileserver.

router.get("/layers/tiles/:filename/:z/:x/:y", (req, res) => {
  const { filename, z, x, y } = req.params;

  // Sanitize filename to prevent path traversal
  const safeFilename = path.basename(filename);
  const mbtilesFile = path.join(MBTILES_PATH, `${safeFilename}.mbtiles`);

  if (!fs.existsSync(mbtilesFile)) {
    return res.status(404).json({ message: "MBTiles file not found." });
  }

  try {
    const MBTilesDB = require("better-sqlite3")(mbtilesFile, { readonly: true });

    // MBTiles uses TMS tile scheme (y is flipped)
    const tmsY = Math.pow(2, parseInt(z)) - 1 - parseInt(y);

    const row = MBTilesDB.prepare(
      "SELECT tile_data FROM tiles WHERE zoom_level = ? AND tile_column = ? AND tile_row = ?"
    ).get(parseInt(z), parseInt(x), tmsY);

    MBTilesDB.close();

    if (!row) {
      return res.status(204).send(); // No tile at this position
    }

    res.set("Content-Type", "image/png");
    res.set("Cache-Control", "public, max-age=86400");
    return res.send(row.tile_data);
  } catch (err) {
    console.error("Tile serving error:", err.message);
    return res.status(500).json({ message: "Failed to read tile." });
  }
});

module.exports = router;
