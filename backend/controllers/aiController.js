const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const xlsx = require("xlsx");
const generateAIReport = require("../services/aiService");
const createPDF = require("../services/pdfService");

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

    // قراءة أول 10 صفوف فقط للمعالجة
    const data = await readDataFile(file);
    const dataSummary = JSON.stringify(data.slice(0, 10), null, 2);

    // توليد تقرير AI
    const reportText = await generateAIReport(prompt, dataSummary);

    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext);
    const filename = `${baseName}.pdf`; 

    // توليد PDF وحفظه في uploads/reports
    const pdfUrl = createPDF(reportText, filename);

    // حذف الملف الأصلي بعد المعالجة
    fs.unlinkSync(file.path);

    res.json({
      message: "Report generated successfully",
      reportText,
      pdfUrl, // هذا الرابط صالح للواجهة الأمامية
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Error generating report", error: error.toString() });
  }
};
