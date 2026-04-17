const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({

  reviewer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Reviewer',
    required: true
  },

  election: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Election',
    required: true
  },

  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate',
    required: true
  },

  reviewText: {
    type: String,
    required: true
  },

  aiScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);