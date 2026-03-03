// routes/ambulanceRoutes.js
import express from "express";

const router = express.Router();

/**
 * GET /api/ambulance/active
 * For now: returns dummy emergency for ambulance dashboard.
 */
router.get("/active", (req, res) => {
  res.json({
    driverName: "Suresh Kumar",
    onDuty: true,
    etaMinutes: 6,
    patient: {
      name: "Arjun Sharma",
      address: "15 Gandhipuram, Coimbatore",
      bloodGroup: "O+",
      allergies: ["Penicillin", "Sulfa"],
      conditions: ["Diabetes", "Hypertension"],
      contact: "+91 98765 43210",
    },
    map: {
      patientLat: 11.0168,
      patientLng: 76.9558,
      driverLat: 11.009,
      driverLng: 76.96,
    },
  });
});

export default router;