import express from "express";
import Driver from "../models/Driver.js";
import Emergency from "../models/Emergency.js";
import User from "../models/User.js";
import { sendEmail } from "../utils/mail.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { patientId, latitude, longitude } = req.body;

    if (!patientId || latitude == null || longitude == null) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const patient = await User.findById(patientId);
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }

    const driver = await Driver.findOne();
    if (!driver) {
      return res.status(500).json({ error: "No driver found" });
    }

    const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

    await Emergency.create({
      patientName: patient.name,
      patientPhone: patient.phone || "N/A",
      patientEmail: patient.email,
      medicalHistory: patient.medicalHistory || "N/A",
      latitude,
      longitude,
      mapLink,
    });

    // ✅ EMAIL MUST BE INSIDE THIS FUNCTION
    if (driver?.email) {
      try {
        const driverEmail = driver.email.trim();

        await sendEmail({
          to: driverEmail,
          subject: "🚨 Emergency Alert - MediConnect",
          text: `
🚨 EMERGENCY ALERT 🚨

Patient Name: ${patient.name}
Phone: ${patient.phone || "N/A"}
Email: ${patient.email || "N/A"}
Medical History: ${patient.medicalHistory || "N/A"}

Location:
${mapLink}

Please respond immediately.
          `,
        });

        console.log("✅ Email sent to:", driverEmail);
      } catch (emailError) {
        console.error("❌ Email sending failed:", emailError.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Emergency alert sent",
    });

  } catch (err) {
    console.error("Emergency error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

export default router;