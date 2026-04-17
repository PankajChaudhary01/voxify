const mongoose = require('mongoose');

const electionSchema = new mongoose.Schema({

  title: { type: String, required: true },

  description: { type: String, required: true },

  electionType: { type: String, required: true },

  electionCommitteeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ElectionCommittee',
    required: true
  },

  startDateTime: { type: Date, required: true },

  endDateTime: { type: Date, required: true },

  // ⭐ Election lifecycle
  status: {
    type: String,
    enum: ['Upcoming', 'Active', 'Closed', 'ResultDeclared'],
    default: 'Upcoming'
  },

  // ⭐ Review system control
  allowReviews: { type: Boolean, default: true },

  // ⭐ Result fields
  winner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate'
  },

  resultPublished: { type: Boolean, default: false },

  // ⭐ AI scoring configuration
  scoringMethod: {
    type: String,
    enum: ['AverageScore', 'WeightedScore'],
    default: 'AverageScore'
  },

  isPublic: { type: Boolean, default: true }

}, { timestamps: true });

module.exports = mongoose.model('Election', electionSchema);