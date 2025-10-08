const express = require("express");
const multer = require("multer");
const { analyzeData } = require("../controllers/aiController");
const auth = require("../middlewares/authMiddleware");
const File = require("../models/FileModel");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// 🧠 تحليل البيانات (رفع ملف CSV + تحويله إلى PDF)
router.post("/analyze", auth, upload.single("file"), analyzeData);

// 📥 تحميل ملف PDF من قاعدة البيانات
router.get("/files/:id/download", auth, async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });

    if (file.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${file.originalName}.pdf"`,
    });

    res.send(file.pdfData);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// 📂 جلب جميع ملفات المستخدم (بدون محتوى الـ PDF)
router.get("/files", auth, async (req, res) => {
  try {
    const files = await File.find({ user: req.user.id }).select("-pdfData");
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// // 🗑️ حذف ملف
// router.delete("/files/:id", auth, async (req, res) => {
//   try {
//     const file = await File.findById(req.params.id);
//     if (!file) return res.status(404).json({ message: "File not found" });

//     if (file.user.toString() !== req.user.id) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     await file.remove();
//     res.json({ message: "File deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// });

console.log("✅ AI & File Routes loaded");

module.exports = router;
