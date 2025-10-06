const express = require('express');
const router = express.Router();
const { registerUser,loginUser } = require('../controllers/UserController');
const { registerValidation } = require('../validators/userValidator');

// Routes
router.post('/register',registerValidation, registerUser);
router.post('/login', loginUser);

module.exports = router;
