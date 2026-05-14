/**
 * routes/users.js
 * User management routes (admin only):
 *   GET    /api/logged-all-user
 *   POST   /api/create-new/user
 *   PUT    /api/change/user-details/:id
 *   DELETE /api/delete-user/:id
 */

const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");
const { authenticate, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// All user management routes require authentication + admin role
router.use(authenticate, requireAdmin);

// ─── GET /api/logged-all-user ─────────────────────────────────────────────────

router.get("/logged-all-user", (req, res) => {
  const users = db
    .prepare(
      `SELECT id, name, email, phone, department, designation, roles, created_at, updated_at
       FROM users
       ORDER BY created_at DESC`
    )
    .all();

  return res.json({ users });
});

// ─── POST /api/create-new/user ────────────────────────────────────────────────

router.post("/create-new/user", (req, res) => {
  const { name, email, phone, password, password_confirmation, department, designation, roles } = req.body;

  // Validate required fields
  const missing = [];
  if (!name) missing.push("name");
  if (!email) missing.push("email");
  if (!password) missing.push("password");

  if (missing.length > 0) {
    return res.status(422).json({
      message: `Missing required fields: ${missing.join(", ")}.`,
    });
  }

  if (password !== password_confirmation) {
    return res.status(422).json({ message: "Passwords do not match." });
  }

  if (password.length < 6) {
    return res.status(422).json({ message: "Password must be at least 6 characters." });
  }

  // Check for duplicate email
  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(email.toLowerCase().trim());

  if (existing) {
    return res.status(409).json({ message: "A user with this email already exists." });
  }

  const hashedPassword = bcrypt.hashSync(password, 12);

  // roles can come in as boolean (true = admin) or string ('admin'/'user')
  let roleValue = "user";
  if (roles === true || roles === "admin") {
    roleValue = "admin";
  }

  const result = db
    .prepare(
      `INSERT INTO users (name, email, phone, password, department, designation, roles)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      name.trim(),
      email.toLowerCase().trim(),
      phone || null,
      hashedPassword,
      department || null,
      designation || null,
      roleValue
    );

  const newUser = db
    .prepare(
      "SELECT id, name, email, phone, department, designation, roles, created_at FROM users WHERE id = ?"
    )
    .get(result.lastInsertRowid);

  return res.status(201).json({
    message: "User created successfully.",
    user: newUser,
  });
});

// ─── PUT /api/change/user-details/:id ────────────────────────────────────────

router.put("/change/user-details/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, phone, department, designation, roles } = req.body;

  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  // If email is being changed, check for duplicates
  if (email && email.toLowerCase().trim() !== user.email) {
    const duplicate = db
      .prepare("SELECT id FROM users WHERE email = ? AND id != ?")
      .get(email.toLowerCase().trim(), id);

    if (duplicate) {
      return res.status(409).json({ message: "Email is already in use by another user." });
    }
  }

  let roleValue = user.roles;
  if (roles !== undefined) {
    roleValue = roles === true || roles === "admin" ? "admin" : "user";
  }

  db.prepare(
    `UPDATE users
     SET name        = ?,
         email       = ?,
         phone       = ?,
         department  = ?,
         designation = ?,
         roles       = ?,
         updated_at  = datetime('now')
     WHERE id = ?`
  ).run(
    name || user.name,
    email ? email.toLowerCase().trim() : user.email,
    phone !== undefined ? phone : user.phone,
    department !== undefined ? department : user.department,
    designation !== undefined ? designation : user.designation,
    roleValue,
    id
  );

  const updated = db
    .prepare(
      "SELECT id, name, email, phone, department, designation, roles, created_at, updated_at FROM users WHERE id = ?"
    )
    .get(id);

  return res.json({ message: "User updated successfully.", user: updated });
});

// ─── DELETE /api/delete-user/:id ─────────────────────────────────────────────

router.delete("/delete-user/:id", (req, res) => {
  const { id } = req.params;

  // Prevent deleting yourself
  if (parseInt(id) === req.user.id) {
    return res.status(400).json({ message: "You cannot delete your own account." });
  }

  const user = db.prepare("SELECT id FROM users WHERE id = ?").get(id);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  db.prepare("DELETE FROM users WHERE id = ?").run(id);

  return res.json({ message: "User deleted successfully." });
});

module.exports = router;
