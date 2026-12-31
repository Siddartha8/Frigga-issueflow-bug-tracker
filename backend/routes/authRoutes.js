const express = require('express');
const { protect, requireRole } = require('../middleware/authMiddleware');
const { register, login, me } = require('../controllers/authController');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, requireRole('user'), me);

module.exports = router;
