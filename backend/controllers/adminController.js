const mongoose = require('mongoose');
const Issue = require('../models/Issue');
const User = require('../models/User');

const getDashboard = async (req, res, next) => {
  try {
    const [users, total, open, inProgress, resolved, closed, critical, recent] =
      await Promise.all([
        User.countDocuments(),
        Issue.countDocuments(),
        Issue.countDocuments({ status: 'Open' }),
        Issue.countDocuments({ status: 'In Progress' }),
        Issue.countDocuments({ status: 'Resolved' }),
        Issue.countDocuments({ status: 'Closed' }),
        Issue.countDocuments({ priority: 'Critical' }),
        Issue.find()
          .populate('reporter', 'fullName username email')
          .populate('assignedTo', 'fullName email')
          .sort({ createdAt: -1 })
          .limit(5),
      ]);
    res.json({ users, total, open, inProgress, resolved, closed, critical, recent });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

const getIssues = async (req, res, next) => {
  try {
    const { search = '', status = '', priority = '', category = '' } = req.query;
    const filter = {};
    if (search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = { $regex: escaped, $options: 'i' };
      filter.$or = [{ title: regex }, { description: regex }];
    }
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    const issues = await Issue.find(filter)
      .populate('reporter', 'fullName username email')
      .populate('assignedTo', 'fullName email')
      .sort({ createdAt: -1 });
    res.json(issues);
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
    const issue = await Issue.findById(req.params.id)
      .populate('reporter', 'fullName username email')
      .populate('assignedTo', 'fullName email');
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
    if (req.body.resolutionNote !== undefined) {
      if (typeof req.body.resolutionNote !== 'string') {
        res.status(400);
        throw new Error('Resolution note must be a string');
      }
      if (req.body.resolutionNote.length > 5000) {
        res.status(400);
        throw new Error('Resolution note cannot exceed 5000 characters');
      }
    }
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      res.status(404);
      throw new Error('Issue not found');
    }
    if (req.body.status !== undefined) issue.status = req.body.status;
    if (req.body.priority !== undefined) issue.priority = req.body.priority;
    if (req.body.category !== undefined) issue.category = req.body.category;
    if (req.body.resolutionNote !== undefined) issue.resolutionNote = req.body.resolutionNote;
    if (req.body.assignedTo !== undefined) {
      if (req.body.assignedTo && !mongoose.isValidObjectId(req.body.assignedTo)) {
        res.status(400);
        throw new Error('Malformed assigned admin ID');
      }
      issue.assignedTo = req.body.assignedTo || null;
    }
    const updated = await issue.save({ runValidators: true });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error('Malformed issue ID');
    }
    const { status, resolutionNote } = req.body;
    if (!['Open', 'In Progress', 'Resolved', 'Closed'].includes(status)) {
      res.status(400);
      throw new Error('Invalid issue status');
    }
    if (resolutionNote !== undefined) {
      if (typeof resolutionNote !== 'string') {
        res.status(400);
        throw new Error('Resolution note must be a string');
      }
      if (resolutionNote.length > 5000) {
        res.status(400);
        throw new Error('Resolution note cannot exceed 5000 characters');
      }
    }
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      res.status(404);
      throw new Error('Issue not found');
    }
    issue.status = status;
    if (resolutionNote !== undefined) issue.resolutionNote = resolutionNote;
    if (req.body.assignedTo !== undefined) {
      if (req.body.assignedTo && !mongoose.isValidObjectId(req.body.assignedTo)) {
        res.status(400);
        throw new Error('Malformed assigned admin ID');
      }
      issue.assignedTo = req.body.assignedTo || null;
    }
    const updated = await issue.save({ runValidators: true });
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard,
  getUsers,
  getIssues,
  getIssueById,
  updateIssue,
  updateStatus,
};
