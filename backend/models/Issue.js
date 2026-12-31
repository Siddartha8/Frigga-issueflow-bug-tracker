const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Issue title is required'],
      trim: true,
      maxlength: [120, 'Issue title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Issue description is required'],
      trim: true,
      maxlength: [5000, 'Issue description cannot exceed 5000 characters'],
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium',
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
      default: 'Open',
    },
    category: {
      type: String,
      trim: true,
      maxlength: [80, 'Category cannot exceed 80 characters'],
      default: 'General',
    },
    stepsToReproduce: {
      type: String,
      trim: true,
      maxlength: [5000, 'Steps cannot exceed 5000 characters'],
      default: '',
    },
    expectedResult: {
      type: String,
      trim: true,
      maxlength: [5000, 'Expected result cannot exceed 5000 characters'],
      default: '',
    },
    actualResult: {
      type: String,
      trim: true,
      maxlength: [5000, 'Actual result cannot exceed 5000 characters'],
      default: '',
    },
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
    resolutionNote: {
      type: String,
      trim: true,
      maxlength: [5000, 'Resolution note cannot exceed 5000 characters'],
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Issue', issueSchema);
