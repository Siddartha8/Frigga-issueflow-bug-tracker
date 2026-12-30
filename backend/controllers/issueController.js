const Issue = require('../models/Issue');
const mongoose = require('mongoose');

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

const getIssues = asyncHandler(async (req, res) => {
  const { search = '', priority = '', status = '' } = req.query;
  const filter = {};

  if (search.trim()) {
    const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const searchRegex = { $regex: escapedSearch, $options: 'i' };
    filter.$or = [
      { title: searchRegex },
      { description: searchRegex },
    ];
  }
  if (priority) filter.priority = priority;
  if (status) filter.status = status;

  const issues = await Issue.find(filter).sort({ createdAt: -1 });
  res.json(issues);
});

const getIssueById = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error('Malformed issue ID');
  }
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    res.status(404);
    throw new Error('Issue not found');
  }
  res.json(issue);
});

const createIssue = asyncHandler(async (req, res) => {
  if (typeof req.body.title !== 'string' || !req.body.title.trim()) {
    res.status(400);
    throw new Error('Issue title is required');
  }
  const issue = await Issue.create({
    title: req.body.title.trim(),
    description: req.body.description,
    priority: req.body.priority,
    status: req.body.status,
  });
  res.status(201).json(issue);
});

const updateIssue = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error('Malformed issue ID');
  }
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    res.status(404);
    throw new Error('Issue not found');
  }

  if (req.body.title !== undefined) {
    if (typeof req.body.title !== 'string' || !req.body.title.trim()) {
      res.status(400);
      throw new Error('Issue title is required');
    }
    issue.title = req.body.title.trim();
  }
  issue.description = req.body.description ?? issue.description;
  issue.priority = req.body.priority ?? issue.priority;
  issue.status = req.body.status ?? issue.status;

  const updatedIssue = await issue.save({ runValidators: true });
  res.json(updatedIssue);
});

const deleteIssue = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error('Malformed issue ID');
  }
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    res.status(404);
    throw new Error('Issue not found');
  }
  await issue.deleteOne();
  res.json({ message: 'Issue deleted successfully' });
});

const getStats = asyncHandler(async (req, res) => {
  const [total, open, inProgress, resolved, closed, low, medium, high, critical] = await Promise.all([
    Issue.countDocuments(),
    Issue.countDocuments({ status: 'Open' }),
    Issue.countDocuments({ status: 'In Progress' }),
    Issue.countDocuments({ status: 'Resolved' }),
    Issue.countDocuments({ status: 'Closed' }),
    Issue.countDocuments({ priority: 'Low' }),
    Issue.countDocuments({ priority: 'Medium' }),
    Issue.countDocuments({ priority: 'High' }),
    Issue.countDocuments({ priority: 'Critical' }),
  ]);
  res.json({ total, open, inProgress, resolved, closed, low, medium, high, critical });
});

module.exports = {
  getIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue,
  getStats,
};
