const express = require("express");
const multer = require("multer");
const auth = require("../middlewares/authMiddleware");
const aiController = require("../controllers/aiController");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/analyze", auth, upload.single("file"), aiController.analyzeData);

router.get("/files/:id/download", auth, aiController.downloadFile);

router.get("/files", auth, aiController.getUserFiles);

router.delete("/files/:id", auth, aiController.deleteFile);

console.log("✅ AI & File Routes loaded");
module.exports = router;
