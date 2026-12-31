const express = require('express');
const { protect, requireRole } = require('../middleware/authMiddleware');
const {
  getDashboard,
  getIssues,
  createIssue,
  getIssueById,
  updateIssue,
  deleteIssue,
} = require('../controllers/userController');

const router = express.Router();

router.use(protect, requireRole('user'));
router.get('/dashboard', getDashboard);
router.route('/issues').get(getIssues).post(createIssue);
router.route('/issues/:id').get(getIssueById).put(updateIssue).delete(deleteIssue);

module.exports = router;
