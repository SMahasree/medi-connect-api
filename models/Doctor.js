import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    specialty: String,
    rating: {
      type: Number,
      default: 4.5,
    },
    experience: Number,
    hospital: String,
  },
  { timestamps: true }
);

export default mongoose.model("Doctor", doctorSchema);