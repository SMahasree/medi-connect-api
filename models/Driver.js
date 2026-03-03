// models/Driver.js
import mongoose from "mongoose";

const driverSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Driver || mongoose.model("Driver", driverSchema);