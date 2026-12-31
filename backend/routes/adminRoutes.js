const express = require('express');
const { protect, requireRole } = require('../middleware/authMiddleware');
const { adminLogin } = require('../controllers/adminAuthController');
const {
  getDashboard,
  getUsers,
  getIssues,
  getIssueById,
  updateIssue,
  updateStatus,
} = require('../controllers/adminController');

const router = express.Router();

router.post('/login', adminLogin);
router.get('/dashboard', protect, requireRole('admin'), getDashboard);
router.get('/users', protect, requireRole('admin'), getUsers);
router.get('/issues', protect, requireRole('admin'), getIssues);
router.get('/issues/:id', protect, requireRole('admin'), getIssueById);
router.put('/issues/:id', protect, requireRole('admin'), updateIssue);
router.patch('/issues/:id/status', protect, requireRole('admin'), updateStatus);

module.exports = router;
