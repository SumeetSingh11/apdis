/**
 * routes/auth.js
 * Authentication routes:
 *   POST /api/login
 *   POST /api/logout
 *   GET  /api/loggeduser
 *   POST /api/reset-password-email
 *   POST /api/reset-password/:token
 *   POST /api/change-password
 */

const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const db = require("../db");
const { authenticate } = require("../middleware/auth");
const { sendPasswordResetEmail } = require("../services/mailer");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "apdis-secret-key";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

// ─── POST /api/login ─────────────────────────────────────────────────────────

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(422).json({ message: "Email and password are required." });
  }

  const user = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email.toLowerCase().trim());

  if (!user) {
    // Still run a dummy compare to prevent timing-based user enumeration
    await bcrypt.compare(password, "$2b$10$invalidhashpadding000000000000000000000000000000000000");
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    roles: user.roles,
  };

  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

  return res.json({
    token,
    name: user.name,
    email: user.email,
    roles: user.roles,
    department: user.department,
    designation: user.designation,
    phone: user.phone,
  });
});

// ─── POST /api/logout ────────────────────────────────────────────────────────

router.post("/logout", authenticate, (req, res) => {
  // JWT is stateless; client should discard the token.
  return res.json({ message: "Logged out successfully." });
});

// ─── GET /api/loggeduser ─────────────────────────────────────────────────────

router.get("/loggeduser", authenticate, (req, res) => {
  const user = db
    .prepare("SELECT id, name, email, phone, department, designation, roles, created_at FROM users WHERE id = ?")
    .get(req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  return res.json({ user });
});

// ─── POST /api/reset-password-email ─────────────────────────────────────────

router.post("/reset-password-email", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(422).json({ message: "Email is required." });
  }

  const user = db
    .prepare("SELECT id, name, email FROM users WHERE email = ?")
    .get(email.toLowerCase().trim());

  // Always return success to prevent email enumeration
  if (!user) {
    return res.json({ message: "If that email is registered, a reset link has been sent." });
  }

  // Invalidate any existing tokens for this email
  db.prepare("DELETE FROM password_reset_tokens WHERE email = ?").run(user.email);

  const token = uuidv4();
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour

  db.prepare(
    "INSERT INTO password_reset_tokens (email, token, expires_at) VALUES (?, ?, ?)"
  ).run(user.email, token, expiresAt);

  const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
  const resetLink = `${frontendUrl}/reset-password/${token}`;

  // Send email (non-blocking)
  sendPasswordResetEmail(user.email, user.name, resetLink).catch((err) => {
    console.error("Failed to send password reset email:", err.message);
  });

  return res.json({ message: "If that email is registered, a reset link has been sent." });
});

// ─── POST /api/reset-password/:token ─────────────────────────────────────────

router.post("/reset-password/:token", async (req, res) => {
  const { token } = req.params;
  const { password, password_confirmation } = req.body;

  if (!password || !password_confirmation) {
    return res.status(422).json({ message: "Password and confirmation are required." });
  }

  if (password !== password_confirmation) {
    return res.status(422).json({ message: "Passwords do not match." });
  }

  if (password.length < 6) {
    return res.status(422).json({ message: "Password must be at least 6 characters." });
  }

  const record = db
    .prepare("SELECT * FROM password_reset_tokens WHERE token = ? AND used = 0")
    .get(token);

  if (!record) {
    return res.status(400).json({ message: "Invalid or already used reset token." });
  }

  if (new Date(record.expires_at) < new Date()) {
    return res.status(400).json({ message: "Reset token has expired. Please request a new one." });
  }

  // Use cost factor 10 (default) — 12 adds ~250 ms of unnecessary blocking
  const hashedPassword = await bcrypt.hash(password, 10);

  db.transaction(() => {
    db.prepare(
      "UPDATE users SET password = ?, updated_at = datetime('now') WHERE email = ?"
    ).run(hashedPassword, record.email);

    db.prepare(
      "UPDATE password_reset_tokens SET used = 1 WHERE token = ?"
    ).run(token);
  })();

  return res.json({ message: "Password reset successfully. Please log in." });
});

// ─── POST /api/change-password ───────────────────────────────────────────────

router.post("/change-password", authenticate, async (req, res) => {
  const { password, password_confirmation } = req.body;

  if (!password || !password_confirmation) {
    return res.status(422).json({ message: "Password and confirmation are required." });
  }

  if (password !== password_confirmation) {
    return res.status(422).json({ message: "Passwords do not match." });
  }

  if (password.length < 6) {
    return res.status(422).json({ message: "Password must be at least 6 characters." });
  }

  // Use cost factor 10 (default) — 12 adds ~250 ms of unnecessary blocking
  const hashedPassword = await bcrypt.hash(password, 10);

  db.prepare(
    "UPDATE users SET password = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(hashedPassword, req.user.id);

  return res.json({ message: "Password changed successfully." });
});

module.exports = router;
