const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({

  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate',
    required: true
  },

  electionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Election',
    required: false
  },

  title: String,

  description: String,

  manifesto: String,

  media: [String],

  socialLinks: {
    facebook: String,
    twitter: String,
    instagram: String,
    website: String,
  },

  startDate: Date,
  endDate: Date,

  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'published'
  },

  views: { type: Number, default: 0 },

  // Optional (bias-sensitive)
  likes: { type: Number, default: 0 },

  // ⭐ AI Review Metrics
  averageScore: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },

  keywords: [String],
  tags: [String],

  createdAt: { type: Date, default: Date.now },

}, { timestamps: true });

module.exports = mongoose.model('Campaign', campaignSchema);