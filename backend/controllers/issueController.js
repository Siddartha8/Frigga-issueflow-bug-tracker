const Issue = require('../models/Issue');

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

const getIssues = asyncHandler(async (req, res) => {
  const { search = '', priority = '', status = '' } = req.query;
  const filter = {};

  if (search.trim()) {
    filter.title = { $regex: search.trim(), $options: 'i' };
  }
  if (priority) filter.priority = priority;
  if (status) filter.status = status;

  const issues = await Issue.find(filter).sort({ createdAt: -1 });
  res.json(issues);
});

const getIssueById = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    res.status(404);
    throw new Error('Issue not found');
  }
  res.json(issue);
});

const createIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.create({
    title: req.body.title,
    description: req.body.description,
    priority: req.body.priority,
    status: req.body.status,
  });
  res.status(201).json(issue);
});

const updateIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    res.status(404);
    throw new Error('Issue not found');
  }

  issue.title = req.body.title ?? issue.title;
  issue.description = req.body.description ?? issue.description;
  issue.priority = req.body.priority ?? issue.priority;
  issue.status = req.body.status ?? issue.status;

  const updatedIssue = await issue.save();
  res.json(updatedIssue);
});

const deleteIssue = asyncHandler(async (req, res) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) {
    res.status(404);
    throw new Error('Issue not found');
  }
  await issue.deleteOne();
  res.json({ message: 'Issue deleted successfully' });
});

const getStats = asyncHandler(async (req, res) => {
  const [total, open, inProgress, resolved, closed, critical] = await Promise.all([
    Issue.countDocuments(),
    Issue.countDocuments({ status: 'Open' }),
    Issue.countDocuments({ status: 'In Progress' }),
    Issue.countDocuments({ status: 'Resolved' }),
    Issue.countDocuments({ status: 'Closed' }),
    Issue.countDocuments({ priority: 'Critical' }),
  ]);
  res.json({ total, open, inProgress, resolved, closed, critical });
});

module.exports = {
  getIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue,
  getStats,
};
