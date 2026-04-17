const express = require('express');
const { authenticate } = require('../middleware/auth');
const { validate, registerSchema, loginSchema } = require('../utils/validation');
const { register, login, getProfile } = require('../controllers/userController');

const router = express.Router();

// Register new user
router.post('/register', validate(registerSchema), register);

// Login user
router.post('/login', validate(loginSchema), login);

// Get user profile (protected)
router.get('/profile', authenticate, getProfile);

module.exports = router;
