const mongoose = require('mongoose');

const ElectionCommitteeSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['electionCommittee'], // limit possible values
    default: 'electionCommittee',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('ElectionCommittee', ElectionCommitteeSchema);
