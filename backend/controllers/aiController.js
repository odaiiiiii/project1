const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const xlsx = require("xlsx");
const generateAIReport = require("../services/aiService");
const PDFDocument = require("pdfkit");
const File = require("../models/FileModel");

// read CSV or Excel file and return data as JSON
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
      try {
        const workbook = xlsx.readFile(file.path);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = xlsx.utils.sheet_to_json(sheet);
        resolve(rows);
      } catch (err) {
        reject(err);
      }
    } else {
      fs.unlinkSync(file.path);
      reject(`Unsupported file type: ${ext}`);
    }
  });
}

// analyze data and generate PDF report
exports.analyzeData = async (req, res) => {
  try {
    const file = req.file;
    const prompt = req.body.prompt;

    if (!file || !prompt) {
      return res.status(400).json({ message: "File and prompt are required" });
    }

    const data = await readDataFile(file);
    const dataSummary = JSON.stringify(data.slice(0, 10), null, 2);

    // generate report text from AI
    const reportText = await generateAIReport(prompt, dataSummary);

    // create PDF in memory
    const doc = new PDFDocument();
    let buffers = [];
    doc.on("data", (chunk) => buffers.push(chunk));
    doc.on("end", async () => {
      try {
        const pdfBuffer = Buffer.concat(buffers);

        // save PDF to database
        const newFile = new File({
          user: req.user.id,
          originalName: `${file.originalname.replace(/\.[^/.]+$/, ".pdf")}`,
          filename: `${Date.now()}-${file.originalname}`,
          pdfData: pdfBuffer,
        });
        await newFile.save();

        // delete uploaded file
        fs.unlinkSync(file.path);

        // return result (report text + file ID)
        res.json({
          message: "Report generated and saved successfully",
          fileId: newFile._id,
          reportText,
        });
      } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error saving PDF", error: err.message });
      }
    });

    // write content to PDF **قبل doc.end()**
    doc.font("Times-Roman").fontSize(14).text(reportText, { align: "left" });
    doc.end();
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error generating report", error: error.toString() });
  }
};

// download PDF file
exports.downloadFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });

    if (file.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${file.originalName}"`,
    });

    res.send(file.pdfData);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// get all user files (without PDF data)
exports.getUserFiles = async (req, res) => {
  try {
    const files = await File.find({ user: req.user.id }).select("-pdfData");
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// delete PDF file
exports.deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });

    if (file.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await file.deleteOne();
    res.json({ message: "File deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
