require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoute');
const aiRoutes = require('./routes/aiRoute');

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ الاتصال بقاعدة البيانات
connectDB();

// ✅ تفعيل CORS
app.use(cors({
  origin: '*', // يسمح لأي دومين بالوصول
  credentials: true
}));

// ✅ تفعيل قراءة JSON
app.use(express.json());

// ✅ جعل مجلد uploads متاح للواجهة الأمامية
app.use("/uploads", express.static("uploads"));

// ✅ المسارات
app.use('/api/users', userRoutes);
console.log("🔹 Loading AI Routes...");
app.use('/api/ai', aiRoutes);

// ✅ بدء السيرفر
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
