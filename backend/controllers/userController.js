const mongoose = require('mongoose');
const Issue = require('../models/Issue');

const getDashboard = async (req, res, next) => {
  try {
    const reporter = req.auth.id;
    const [total, open, inProgress, resolved, closed, recent] = await Promise.all([
      Issue.countDocuments({ reporter }),
      Issue.countDocuments({ reporter, status: 'Open' }),
      Issue.countDocuments({ reporter, status: 'In Progress' }),
      Issue.countDocuments({ reporter, status: 'Resolved' }),
      Issue.countDocuments({ reporter, status: 'Closed' }),
      Issue.find({ reporter }).sort({ createdAt: -1 }).limit(5),
    ]);
    res.json({ total, open, inProgress, resolved, closed, recent });
  } catch (error) {
    next(error);
  }
};

const getIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find({ reporter: req.auth.id }).sort({ createdAt: -1 });
    res.json(issues);
  } catch (error) {
    next(error);
  }
};

const createIssue = async (req, res, next) => {
  try {
    const issue = await Issue.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      priority: req.body.priority,
      stepsToReproduce: req.body.stepsToReproduce,
      expectedResult: req.body.expectedResult,
      actualResult: req.body.actualResult,
      status: 'Open',
      reporter: req.auth.id,
    });
    res.status(201).json(issue);
  } catch (error) {
    next(error);
  }
};

const getIssueById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error('Malformed issue ID');
    }
    const issue = await Issue.findOne({ _id: req.params.id, reporter: req.auth.id })
      .populate('reporter', 'fullName username email');
    if (!issue) {
      res.status(404);
      throw new Error('Issue not found');
    }
    res.json(issue);
  } catch (error) {
    next(error);
  }
};

const updateIssue = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error('Malformed issue ID');
    }
    const issue = await Issue.findOne({ _id: req.params.id, reporter: req.auth.id });
    if (!issue) {
      res.status(404);
      throw new Error('Issue not found');
    }
    if (issue.status !== 'Open') {
      res.status(403);
      throw new Error('Only open issues can be edited by their reporter');
    }
    const allowedFields = [
      'title',
      'description',
      'category',
      'priority',
      'stepsToReproduce',
      'expectedResult',
      'actualResult',
    ];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) issue[field] = req.body[field];
    });
    const updated = await issue.save({ runValidators: true });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

const deleteIssue = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error('Malformed issue ID');
    }
    const issue = await Issue.findOne({ _id: req.params.id, reporter: req.auth.id });
    if (!issue) {
      res.status(404);
      throw new Error('Issue not found');
    }
    if (issue.status !== 'Open') {
      res.status(403);
      throw new Error('Only open issues can be deleted by their reporter');
    }
    await issue.deleteOne();
    res.json({ message: 'Issue deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard,
  getIssues,
  createIssue,
  getIssueById,
  updateIssue,
  deleteIssue,
};
