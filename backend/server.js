require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoute');
const aiRoutes = require('./routes/aiRoute');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use('/api/users', userRoutes);
console.log("🔹 Loading AI Routes...");
app.use('/api/ai', aiRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
