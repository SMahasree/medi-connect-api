import express from "express";
import mongoose from "mongoose";
import User from "../models/User.js";
import Patient from "../models/Patient.js";

const router = express.Router();

/**
 * GET /api/patient/:userId/dashboard
 */
router.get("/:userId/dashboard", async (req, res) => {
  const { userId } = req.params;

  try {
    // Prevent invalid ObjectId crash
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    // Find user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "Patient not found" });
    }

    // Find patient details
    const patient = await Patient.findOne({ user_id: userId });

    const dashboard = {
      profile: {
        name: user.name,
        email: user.email,
        age: patient?.age || null,
        bloodGroup: patient?.bloodGroup || null,
        chronicConditions: patient?.conditions || [],
        allergies: patient?.allergies || [],
        contact: patient?.contact || null,
      },
      stats: {
        upcomingAppointments: 2,
        activePrescriptions: 2,
        allergiesCount: patient?.allergies?.length || 0,
        pastVisits: 7,
      },
    };

    res.json(dashboard);
  } catch (err) {
    console.error("Error in GET /api/patient/:userId/dashboard:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;