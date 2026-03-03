// routes/authRoutes.js
import express from "express";
import User from "../models/User.js";

const router = express.Router();

const doctorEmails = ["doctor@example.com"];
const adminEmails = ["admin@example.com"];
const ambulanceEmails = ["ambulance@example.com"];

function getRoleForEmail(email) {
  const e = (email || "").toLowerCase();
  if (doctorEmails.includes(e)) return "doctor";
  if (adminEmails.includes(e)) return "admin";
  if (ambulanceEmails.includes(e)) return "ambulance";
  return "patient";
}

router.post("/google", async (req, res) => {
  const { firebaseUid, name, email, role } = req.body;

  if (!firebaseUid || !email) {
    return res
      .status(400)
      .json({ error: "firebaseUid and email are required" });
  }

  try {
    // 1️⃣ Check if user already exists
    let existingUser = await User.findOne({ firebase_uid: firebaseUid });

    const requestedRole = role || null;

    if (existingUser) {
      // If role sent and different → update
      if (requestedRole && requestedRole !== existingUser.role) {
        existingUser.role = requestedRole;
        await existingUser.save();
      }

      return res.json(existingUser);
    }

    // 2️⃣ New user → decide role
    const finalRole = requestedRole || getRoleForEmail(email);

    const newUser = new User({
      firebase_uid: firebaseUid,
      name: name || null,
      email,
      role: finalRole,
    });

    await newUser.save();

    res.status(201).json(newUser);

  } catch (err) {
    console.error("Error in POST /api/auth/google:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/user/:firebaseUid", async (req, res) => {
  const { firebaseUid } = req.params;

  try {
    const user = await User.findOne({ firebase_uid: firebaseUid });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);

  } catch (err) {
    console.error("Error in GET /api/auth/user/:firebaseUid:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;