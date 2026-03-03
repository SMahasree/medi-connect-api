import express from "express";
import User from "../models/User.js";

const router = express.Router();

/**
 * GET /api/admin/overview
 * Returns summary for admin dashboard
 */
router.get("/overview", async (req, res) => {
  try {
    const patients = await User.countDocuments({ role: "patient" });
    const doctors = await User.countDocuments({ role: "doctor" });
    const admins = await User.countDocuments({ role: "admin" });

    res.json({
      registeredPatients: patients,
      registeredDoctors: doctors,
      admins: admins,
      emergencyAlertsToday: 12,
      avgResponseTimeMin: 6.4,
      activeConsultations: 47,
    });
  } catch (err) {
    console.error("Error in GET /api/admin/overview:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;