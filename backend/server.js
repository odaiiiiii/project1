require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoute");
const aiRoutes = require("./routes/aiRoute");

const app = express();
const PORT = process.env.PORT || 3000;

// connect to database
connectDB();

// cors settings
app.use(
  cors({
    origin: "http://localhost:4200", // لاحقًا غيرها إلى رابط الفرونت على Render
    credentials: true,
  })
);

app.use(express.json());

app.use("/uploads", express.static("uploads"));

//  Routes
app.use("/api/users", userRoutes);
app.use("/api/ai", aiRoutes);

// 👇 هذا الجديد
app.get('/', (req, res) => {
  res.send('✅ Backend is running on Render');
});

//  start server
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
