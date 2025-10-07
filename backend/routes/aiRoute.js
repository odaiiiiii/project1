const express = require("express");
const multer = require("multer");
const { analyzeData } = require("../controllers/aiController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/analyze",authMiddleware, upload.single("file"), analyzeData);
console.log(" AI Route loaded"); //done 




module.exports = router;
