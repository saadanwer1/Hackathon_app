import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  filename: { type: String, required: true },
  originalName: { type: String },
  mimeType: { type: String },
  size: { type: Number },
  uploadDate: { type: Date, default: Date.now },
  reportDate: { type: Date },
  summary: {
    en: { type: String },
    romanUrdu: { type: String },
    flaggedFindings: [String],
    doctorQuestions: [String],
    dietAdvice: [String],
  },
});

export default mongoose.model("Report", reportSchema);
