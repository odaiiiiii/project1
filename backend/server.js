require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoute');
const aiRoutes = require('./routes/aiRoute');

const app = express();
const PORT = process.env.PORT || 3000;

// connect to database
connectDB();

// cors settings
app.use(cors({
  origin: 'http://localhost:4200', // accept requests from any origin
  credentials: true
}));

app.use(express.json());

app.use("/uploads", express.static("uploads"));

//  Routes
app.use('/api/users', userRoutes);
console.log(" Loading AI Routes...");
app.use('/api/ai', aiRoutes);

//  start server 
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
