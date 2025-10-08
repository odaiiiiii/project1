// services/pdfService.js
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

function createPDF(reportText, filename) {
  const pdfDir = path.join(__dirname, "../uploads/reports");
  if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir, { recursive: true });

  const pdfPath = path.join(pdfDir, filename);
  const doc = new PDFDocument();

  doc.pipe(fs.createWriteStream(pdfPath));
  doc.font("Times-Roman").fontSize(14).text(reportText, { align: "left" });
  doc.end();

  // نرجع الرابط الذي يمكن للواجهة الأمامية الوصول إليه
  return `/uploads/reports/${filename}`;
} 

module.exports = createPDF;
