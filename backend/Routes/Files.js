import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import Report from "../models/report.js";
import Vital from "../models/Vital.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${file.fieldname}-${unique}${path.extname(file.originalname)}`);
  },
});
const upload = multer({ storage });

// Upload report
router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    const { filename, originalname, mimetype, size } = req.file;
    const report = new Report({
      user: req.user.id,
      filename,
      originalName: originalname,
      mimeType: mimetype,
      size,
    });
    await report.save();
    res.json({ message: "Uploaded", report });
  } catch (err) {
    res.status(500).json({ message: "Upload failed" });
  }
});

// Get user reports
router.get("/reports", auth, async (req, res) => {
  const reports = await Report.find({ user: req.user.id }).sort({ uploadDate: -1 });
  res.json({ reports });
});

// Get single report
router.get("/reports/:id", auth, async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: "Not found" });
    if (report.user.toString() !== req.user.id)
      return res.status(403).json({ message: "Forbidden" });
    res.json({ report });
  } catch (err) {
      res.status(500).json({ message: "Server Error" });
  }
});

// Add a Vital
router.post("/vitals", auth, async (req, res) => {
  try {
    const { type, value, note } = req.body;
    const vital = new Vital({
      user: req.user.id,
      type,
      value,
      note,
    });
    await vital.save();
    res.status(201).json({ message: "Vital added", vital });
  } catch (err) {
    res.status(500).json({ message: "Failed to add vital" });
  }
});

// Get all Vitals for a user
router.get("/vitals", auth, async (req, res) => {
  try {
    const vitals = await Vital.find({ user: req.user.id }).sort({ recordedAt: -1 });
    res.json({ vitals });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch vitals" });
  }
});

export default router;