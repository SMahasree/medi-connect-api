// utils/mail.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

let transporter = null;

if (EMAIL_USER && EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  // Verify connection
  transporter.verify((error) => {
    if (error) {
      console.error("❌ SMTP Connection Failed:", error);
    } else {
      console.log("✅ SMTP Server Ready");
    }
  });
} else {
  console.warn("⚠️ EMAIL_USER / EMAIL_PASS not set — email disabled");
}

/**
 * Send email function
 */
export async function sendEmail({ to, subject, text, html }) {
  if (!transporter) {
    console.log("⚠️ Email skipped (SMTP not configured)");
    return;
  }

  try {
    const info = await transporter.sendMail({
      from: `"MediConnect Emergency" <${EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("📧 Email sent successfully to:", to);
    console.log("Message ID:", info.messageId);
  } catch (err) {
    console.error("❌ Email sending failed:");
    console.error("To:", to);
    console.error(err.message);
  }
}