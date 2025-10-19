import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, enum: ["BP", "Sugar", "Weight", "Other"], required: true },
  value: { type: String, required: true },
  note: { type: String },
  recordedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Vital", vitalSchema);
