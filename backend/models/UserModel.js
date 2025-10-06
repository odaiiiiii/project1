const mongoose = require('mongoose');

// تعريف الـ Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// إنشاء الـ Model
const User = mongoose.model('User', userSchema);

module.exports = User;
