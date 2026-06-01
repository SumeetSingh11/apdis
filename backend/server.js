/**
 * server.js
 * APDIS Backend API Server
 * Arunachal Pradesh Drainage Information System
 *
 * Endpoints:
 *   POST   /api/login
 *   POST   /api/logout
 *   GET    /api/loggeduser
 *   POST   /api/reset-password-email
 *   POST   /api/reset-password/:token
 *   POST   /api/change-password
 *   GET    /api/logged-all-user
 *   POST   /api/create-new/user
 *   PUT    /api/change/user-details/:id
 *   DELETE /api/delete-user/:id
 *   GET    /api/layers
 *   GET    /api/layers/:id
 *   GET    /api/layers/tiles/:filename/:z/:x/:y
 */

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5001;

// ─── Security middleware ──────────────────────────────────────────────────────

app.use(helmet());

// CORS – allow the Vue dev server and any configured origins
// Set CORS_ORIGINS=* in .env to allow all origins (useful for IP-based testing)
const rawOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000,http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

const allowAllOrigins = rawOrigins.includes("*");

app.use(
  cors({
    origin: allowAllOrigins
      ? "*"
      : (origin, callback) => {
          // Allow requests with no origin (e.g., curl, Postman)
          if (!origin || rawOrigins.includes(origin)) {
            callback(null, true);
          } else {
            callback(new Error(`CORS: origin ${origin} not allowed`));
          }
        },
    // credentials cannot be used with wildcard origin
    credentials: !allowAllOrigins,
  })
);

// ─── Body parsing ─────────────────────────────────────────────────────────────

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Rate limiting ────────────────────────────────────────────────────────────

// Strict limit on auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  message: { message: "Too many requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

// General API limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: "Too many requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/login", authLimiter);
app.use("/api/reset-password-email", authLimiter);
app.use("/api", apiLimiter);

// ─── Ensure database is initialized ──────────────────────────────────────────

const DB_PATH = path.resolve(__dirname, process.env.DATABASE_PATH || "./database/apdis.db");
const SCHEMA_PATH = path.resolve(__dirname, "database", "schema.sql");

if (!fs.existsSync(DB_PATH)) {
  console.log("🗄️  Database not found. Running migration...");
  const Database = require("better-sqlite3");
  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  if (fs.existsSync(SCHEMA_PATH)) {
    const schema = fs.readFileSync(SCHEMA_PATH, "utf8");
    const statements = schema.split(";").map((s) => s.trim()).filter((s) => s.length > 0);
    db.transaction(() => {
      for (const stmt of statements) db.prepare(stmt).run();
    })();
    console.log("✅ Database schema created.");
  }
  db.close();
}

// ─── Routes ───────────────────────────────────────────────────────────────────

const authRoutes = require("./src/routes/auth");
const userRoutes = require("./src/routes/users");
const layerRoutes = require("./src/routes/layers");

app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", layerRoutes);

// ─── Health check ─────────────────────────────────────────────────────────────

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "APDIS Backend API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// ─── 404 handler ─────────────────────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.path} not found.` });
});

// ─── Global error handler ─────────────────────────────────────────────────────

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal server error." });
});

// ─── Start server ─────────────────────────────────────────────────────────────

const server = app.listen(PORT, () => {
  console.log(`\n🚀 APDIS Backend running on http://localhost:${PORT}`);
  console.log(`   Environment : ${process.env.NODE_ENV || "development"}`);
  console.log(`   Database    : ${DB_PATH}`);
  console.log(`   MBTiles     : ${process.env.MBTILES_DATA_PATH || "(not set)"}`);
  console.log(`\n   Endpoints:`);
  console.log(`   POST   /api/login`);
  console.log(`   POST   /api/logout`);
  console.log(`   GET    /api/loggeduser`);
  console.log(`   POST   /api/reset-password-email`);
  console.log(`   POST   /api/reset-password/:token`);
  console.log(`   POST   /api/change-password`);
  console.log(`   GET    /api/logged-all-user`);
  console.log(`   POST   /api/create-new/user`);
  console.log(`   PUT    /api/change/user-details/:id`);
  console.log(`   DELETE /api/delete-user/:id`);
  console.log(`   GET    /api/layers`);
  console.log(`   GET    /api/layers/:id`);
  console.log(`   GET    /api/layers/tiles/:filename/:z/:x/:y\n`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`\n❌  Port ${PORT} is already in use.`);
    console.error(`   Another process is holding the port. To fix it, run:`);
    console.error(`   Windows:  netstat -ano | findstr :${PORT}  → then: taskkill /PID <pid> /F`);
    console.error(`   PowerShell: Stop-Process -Id (Get-NetTCPConnection -LocalPort ${PORT}).OwningProcess -Force\n`);
  } else {
    console.error("Server error:", err);
  }
  process.exit(1);
});

module.exports = app;
