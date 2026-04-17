import React, { useState } from 'react';
import axios from 'axios';

export default function ApplyCandidate() {
  const [formData, setFormData] = useState({
    fullName: '',
    electionType: '',
    manifesto: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/candidates/apply', formData)
      .then(() => alert("Application submitted"))
      .catch(err => console.error(err));
  };

  return (
    <div className="container py-5">
      <h3>Apply as Candidate</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Full Name</label>
          <input type="text" className="form-control" required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label>Election Type</label>
          <select className="form-select" required
            value={formData.electionType}
            onChange={(e) => setFormData({ ...formData, electionType: e.target.value })}
          >
            <option value="">Select Type</option>
            <option>Association Election</option>
            <option>Housing Society Voting</option>
            <option>Political Voting</option>
            <option>Shareholder Voting</option>
            <option>Club Voting</option>
            <option>Student Voting</option>
            <option>Corporate Voting</option>
            <option>NGO Voting</option>
            <option>Government Elections</option>
          </select>
        </div>
        <div className="mb-3">
          <label>Manifesto</label>
          <textarea className="form-control" rows="3" required
            value={formData.manifesto}
            onChange={(e) => setFormData({ ...formData, manifesto: e.target.value })}
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit Application</button>
      </form>
    </div>
  );
}
