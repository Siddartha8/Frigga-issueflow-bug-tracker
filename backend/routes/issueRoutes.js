const express = require('express');
const {
  getIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue,
  getStats,
} = require('../controllers/issueController');

const router = express.Router();

router.get('/stats', getStats);
router.route('/').get(getIssues).post(createIssue);
router.route('/:id').get(getIssueById).put(updateIssue).delete(deleteIssue);

module.exports = router;
