import express from "express";
import User from "../models/User.js";
import Doctor from "../models/Doctor.js";

const router = express.Router();

/**
 * GET /api/doctor/:userId/dashboard
 */
router.get("/:userId/dashboard", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    const doctor = await Doctor.findOne({ user_id: userId });

    const dashboard = {
      profile: {
        name: user.name || "Doctor",
        email: user.email,
        specialty: doctor?.specialty || "Cardiologist",
        rating: doctor?.rating || 4.9,
      },
      stats: {
        todaysPatients: 3,
        emergencies: 1,
        prescriptions: 8,
      },
      schedule: [
        {
          name: "Arjun Sharma",
          time: "10:30 AM • Follow-up",
          status: "upcoming",
        },
        {
          name: "Meera Patel",
          time: "11:15 AM • Consultation",
          status: "in-progress",
        },
        {
          name: "Vijay Kumar",
          time: "12:00 PM • New Patient",
          status: "waiting",
        },
      ],
    };

    res.json(dashboard);
  } catch (err) {
    console.error("Error in GET /api/doctor/:userId/dashboard:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;