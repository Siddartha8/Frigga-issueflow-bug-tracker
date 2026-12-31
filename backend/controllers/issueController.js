const Issue = require('../models/Issue');
const mongoose = require('mongoose');

const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

const getIssues = asyncHandler(async (req, res) => {
  const { search = '', priority = '', status = '', category = '' } = req.query;
  const filter = {};
  if (req.auth.role === 'user') filter.reporter = req.auth.id;

  if (search.trim()) {
    const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const searchRegex = { $regex: escapedSearch, $options: 'i' };
    filter.$or = [{ title: searchRegex }, { description: searchRegex }];
  }
  if (priority) filter.priority = priority;
  if (status) filter.status = status;
  if (category) filter.category = category;

  const issues = await Issue.find(filter)
    .populate('reporter', 'fullName username email')
    .populate('assignedTo', 'fullName email')
    .sort({ createdAt: -1 });
  res.json(issues);
});

const getIssueById = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error('Malformed issue ID');
  }
  const issue = await Issue.findById(req.params.id)
    .populate('reporter', 'fullName username email')
    .populate('assignedTo', 'fullName email');
  if (!issue) {
    res.status(404);
    throw new Error('Issue not found');
  }
  if (req.auth.role === 'user' && issue.reporter?._id.toString() !== req.auth.id) {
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
    status: 'Open',
    category: req.body.category,
    stepsToReproduce: req.body.stepsToReproduce,
    expectedResult: req.body.expectedResult,
    actualResult: req.body.actualResult,
    reporter: req.auth.role === 'user' ? req.auth.id : req.body.reporter,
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
  if (req.auth.role === 'user' && issue.reporter?.toString() !== req.auth.id) {
    res.status(404);
    throw new Error('Issue not found');
  }
  if (req.auth.role === 'user' && issue.status !== 'Open') {
    res.status(403);
    throw new Error('Only open issues can be edited');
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
  if (req.auth.role === 'admin' && req.body.status !== undefined) {
    issue.status = req.body.status;
  }
  if (req.body.category !== undefined) issue.category = req.body.category;
  if (req.body.stepsToReproduce !== undefined) issue.stepsToReproduce = req.body.stepsToReproduce;
  if (req.body.expectedResult !== undefined) issue.expectedResult = req.body.expectedResult;
  if (req.body.actualResult !== undefined) issue.actualResult = req.body.actualResult;
  if (req.auth.role === 'admin' && req.body.resolutionNote !== undefined) {
    if (typeof req.body.resolutionNote !== 'string') {
      res.status(400);
      throw new Error('Resolution note must be a string');
    }
    if (req.body.resolutionNote.length > 5000) {
      res.status(400);
      throw new Error('Resolution note cannot exceed 5000 characters');
    }
    issue.resolutionNote = req.body.resolutionNote;
  }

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
  if (req.auth.role === 'user' && issue.reporter?.toString() !== req.auth.id) {
    res.status(404);
    throw new Error('Issue not found');
  }
  if (req.auth.role === 'user' && issue.status !== 'Open') {
    res.status(403);
    throw new Error('Only open issues can be deleted');
  }
  await issue.deleteOne();
  res.json({ message: 'Issue deleted successfully' });
});

const getStats = asyncHandler(async (req, res) => {
  const filter = req.auth.role === 'user' ? { reporter: req.auth.id } : {};
  const [total, open, inProgress, resolved, closed, low, medium, high, critical] =
    await Promise.all([
      Issue.countDocuments(filter),
      Issue.countDocuments({ ...filter, status: 'Open' }),
      Issue.countDocuments({ ...filter, status: 'In Progress' }),
      Issue.countDocuments({ ...filter, status: 'Resolved' }),
      Issue.countDocuments({ ...filter, status: 'Closed' }),
      Issue.countDocuments({ ...filter, priority: 'Low' }),
      Issue.countDocuments({ ...filter, priority: 'Medium' }),
      Issue.countDocuments({ ...filter, priority: 'High' }),
      Issue.countDocuments({ ...filter, priority: 'Critical' }),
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
