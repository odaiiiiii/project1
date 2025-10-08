 const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  originalName: { type: String, required: true },
  filename: { type: String, required: true }, 
  pdfData: { type: Buffer }, 
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('File', fileSchema);
