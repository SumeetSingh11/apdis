/**
 * mailer.js
 * Email service using Nodemailer.
 * Sends password reset emails.
 */

const nodemailer = require("nodemailer");

/**
 * Creates a Nodemailer transporter from environment variables.
 * Falls back to Ethereal (test) transport if SMTP is not configured.
 */
async function getTransporter() {
  if (process.env.SMTP_USER && process.env.SMTP_PASS &&
      process.env.SMTP_USER !== "your-email@gmail.com") {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  // Development fallback: use Ethereal test account
  const testAccount = await nodemailer.createTestAccount();
  console.log("📧 Using Ethereal test email account:", testAccount.user);

  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
}

/**
 * Sends a password reset email.
 * @param {string} toEmail - Recipient email address
 * @param {string} toName  - Recipient name
 * @param {string} resetLink - Full reset URL with token
 */
async function sendPasswordResetEmail(toEmail, toName, resetLink) {
  const transporter = await getTransporter();

  const info = await transporter.sendMail({
    from: `"APDIS System" <${process.env.EMAIL_FROM || "noreply@apdis.gov.in"}>`,
    to: toEmail,
    subject: "APDIS – Password Reset Request",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #1F3559; padding: 20px; text-align: center;">
          <h2 style="color: white; margin: 0;">
            Arunachal Pradesh Drainage Information System
          </h2>
          <p style="color: #ccc; margin: 4px 0 0;">Government of Arunachal Pradesh</p>
        </div>

        <div style="padding: 30px; background-color: #f9f9f9;">
          <p>Dear <strong>${toName}</strong>,</p>

          <p>We received a request to reset the password for your APDIS account.</p>

          <p>Click the button below to reset your password. This link is valid for <strong>1 hour</strong>.</p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetLink}"
               style="background-color: #1867C0; color: white; padding: 12px 28px;
                      text-decoration: none; border-radius: 4px; font-size: 16px;">
              Reset Password
            </a>
          </div>

          <p style="color: #666; font-size: 13px;">
            If you did not request a password reset, please ignore this email.
            Your password will remain unchanged.
          </p>

          <p style="color: #666; font-size: 13px;">
            Or copy and paste this link into your browser:<br/>
            <a href="${resetLink}" style="color: #1867C0;">${resetLink}</a>
          </p>
        </div>

        <div style="background-color: #eee; padding: 15px; text-align: center; font-size: 12px; color: #888;">
          © ${new Date().getFullYear()} APDIS – Government of Arunachal Pradesh
        </div>
      </div>
    `,
  });

  // In development, log the preview URL
  if (process.env.NODE_ENV !== "production") {
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log("📧 Email preview URL:", previewUrl);
    }
  }

  return info;
}

module.exports = { sendPasswordResetEmail };
