const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({

  fullName: { type: String, required: true },

  email: { type: String, required: true, unique: true },

  password: { type: String }, // optional

  electionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Election',
    required: true
  },

  electionCommitteeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ElectionCommittee',
    required: true
  },

  manifesto: { type: String, required: true },

  image: { type: String },

  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Blocked'],
    default: 'Pending'
  },

  appliedOn: { type: Date, default: Date.now },

  averageScore: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 }

}, { timestamps: true });

module.exports = mongoose.model('Candidate', candidateSchema);