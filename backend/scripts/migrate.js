/**
 * migrate.js
 * Creates the SQLite database and runs the schema.
 */

require("dotenv").config();
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

const DB_PATH = path.resolve(__dirname, "..", process.env.DATABASE_PATH || "./database/apdis.db");
const SCHEMA_PATH = path.resolve(__dirname, "..", "database", "schema.sql");

// Ensure the database directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
  console.log(`Created directory: ${dbDir}`);
}

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

const schema = fs.readFileSync(SCHEMA_PATH, "utf8");

// Execute each statement
const statements = schema
  .split(";")
  .map((s) => s.trim())
  .filter((s) => s.length > 0);

db.transaction(() => {
  for (const stmt of statements) {
    db.prepare(stmt).run();
  }
})();

console.log("✅ Database migrated successfully:", DB_PATH);
db.close();
