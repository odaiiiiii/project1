const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const xlsx = require("xlsx");
const generateAIReport = require("../services/aiService");
const PDFDocument = require("pdfkit");
const File = require("../models/FileModel");

function readDataFile(file) {
  return new Promise((resolve, reject) => {
    const ext = path.extname(file.originalname).toLowerCase();

    if (ext === ".csv") {
      const rows = [];
      fs.createReadStream(file.path)
        .pipe(csv())
        .on("data", (row) => rows.push(row))
        .on("end", () => resolve(rows))
        .on("error", reject);
    } else if (ext === ".xlsx") {
      const workbook = xlsx.readFile(file.path);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = xlsx.utils.sheet_to_json(sheet);
      resolve(rows);
    } else {
      reject(`Unsupported file type: ${ext}`);
    }
  });
}

exports.analyzeData = async (req, res) => {
  try {
    const file = req.file;
    const prompt = req.body.prompt;

    if (!file || !prompt) {
      return res.status(400).json({ message: "File and prompt are required" });
    }

    const data = await readDataFile(file);
    const dataSummary = JSON.stringify(data.slice(0, 10), null, 2);

    const reportText = await generateAIReport(prompt, dataSummary);

    // توليد PDF وحفظه في Buffer
    const doc = new PDFDocument();
    let buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", async () => {
      const pdfBuffer = Buffer.concat(buffers);

      // حفظ الملف في MongoDB
      const newFile = new File({
        user: req.user.id,
        originalName: file.originalname,
        filename: `${Date.now()}-${file.originalname}`,
        pdfData: pdfBuffer,
      });
      await newFile.save();

      // حذف الملف الأصلي من السيرفر
      fs.unlinkSync(file.path);

      res.json({
        message: "Report generated and saved successfully",
        fileId: newFile._id,
        reportText: reportText,
      });
    });

    doc.font("Times-Roman").fontSize(14).text(reportText, { align: "left" });
    doc.end();
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error generating report", error: error.toString() });
  }
};
