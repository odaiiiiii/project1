require('dotenv').config();
const express = require('express');
<<<<<<< HEAD
const cors = require('cors'); 
=======
const cors = require('cors'); // ✅ استيراد cors
>>>>>>> origin/register-fetch-api
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoute');
const aiRoutes = require('./routes/aiRoute');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

// ✅ تفعيل CORS لكل الطلبات
app.use(cors({
  origin: '*', // السماح لكل الأصول
}));

app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ✅ تفعيل CORS
app.use(cors({
  origin: '*', // يسمح لأي دومين بالوصول، يمكن تغييره لعنوان معين
  credentials: true // إذا كنت تستخدم الكوكيز أو التوثيق
}));

app.use('/api/users', userRoutes);
console.log("🔹 Loading AI Routes...");
app.use('/api/ai', aiRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
