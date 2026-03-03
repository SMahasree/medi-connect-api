import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { createServer } from "http";
import { Server } from "socket.io";

import authRoutes from "./routes/authRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import ambulanceRoutes from "./routes/ambulanceRoutes.js";
import emergencyRoutes from "./routes/emergency.js";
import driverRoutes from "./routes/driverRoutes.js"; // ✅ added

dotenv.config();

const app = express();
const httpServer = createServer(app);

// ---------------- Socket.IO ----------------
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  },
});

app.set("io", io);

// ---------------- MongoDB ----------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Error:", err);
    process.exit(1);
  });

// ---------------- Middlewares ----------------
app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
  })
);

app.use(express.json());

// ---------------- Test Route ----------------
app.get("/", (req, res) => {
  res.send("MediConnect API running ✅");
});

// ---------------- API Routes ----------------
app.use("/api/auth", authRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ambulance", ambulanceRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/drivers", driverRoutes); // ✅ added

// ---------------- Socket Events ----------------
io.on("connection", (socket) => {
  console.log("🔌 socket connected:", socket.id);

  socket.on("emergency-alert", (data) => {
    console.log("🚨 emergency-alert received:", data);
    io.emit("emergency-broadcast", data);
  });

  socket.on("disconnect", () => {
    console.log("🔌 socket disconnected:", socket.id);
  });
});

// ---------------- Error Handler ----------------
app.use((err, req, res, next) => {
  console.error("❌ Server error:", err);
  res.status(500).json({ message: err.message || "Server error" });
});

// ---------------- Start Server ----------------
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () =>
  console.log(`✅ Server listening on port ${PORT}`)
);