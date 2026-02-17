const express = require('express');
const healthController = require('../controllers/healthController');
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const authRoutes = require('./auth');
const botsRoutes = require('./bots');

const router = express.Router();

router.get('/health', healthController.getHealth);
router.use('/auth', authRoutes);
router.get('/me', authMiddleware, authController.getMe);
router.use('/bots', authMiddleware, botsRoutes);

module.exports = router;

