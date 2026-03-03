import mongoose from "mongoose";

const emergencySchema = new mongoose.Schema({
  patientName: String,
  patientPhone: String,
  patientEmail: String,
  medicalHistory: String,
  latitude: Number,
  longitude: Number,
  mapLink: String,
  createdAt: { type: Date, default: Date.now } // optional if you want manual control
});

// ✅ Prevent overwriting model if already compiled
export default mongoose.models.Emergency || mongoose.model("Emergency", emergencySchema);