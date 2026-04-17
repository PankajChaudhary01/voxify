const mongoose = require('mongoose');

const reviewerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },

  email: { type: String, required: true, unique: true },

  password: { type: String, required: true },

  reviewerId: { type: String, required: true, unique: true },

  image: { type: String },

  electionCommitteeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Blocked'],
    default: 'Pending'
  }

}, { timestamps: true });

module.exports = mongoose.model('Reviewer', reviewerSchema);