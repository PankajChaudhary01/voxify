import React, { useState, useEffect } from 'react';

export default function ApplyForElection() {
  const [formData, setFormData] = useState({
    fullName: '',
    electionId: '',
    manifesto: ''
  });
  const [message, setMessage] = useState('');
  const [upcomingElections, setUpcomingElections] = useState([]);

  useEffect(() => {
    fetch('https://voxify-ia09.onrender.com/api/elections/upcoming-elections')
      .then(res => res.json())
      .then(data => setUpcomingElections(data))
      .catch(console.error);
  }, []);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await fetch('https://voxify-ia09.onrender.com/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error('Failed to submit application');

      setMessage('Application submitted successfully!');
      setFormData({ fullName: '', electionId: '', manifesto: '' });
    } catch (err) {
      setMessage('Failed to submit application.');
      console.error(err);
    }
  };

  return (
    <div className="container py-5">
      <h2>Apply for Election</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            name="fullName"
            type="text"
            className="form-control"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Select Election</label>
          <select
            name="electionId"
            className="form-select"
            value={formData.electionId}
            onChange={handleChange}
            required
          >
            <option value="">Select upcoming election</option>
            {upcomingElections.map(election => (
              <option key={election._id} value={election._id}>
                {election.title}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Manifesto</label>
          <textarea
            name="manifesto"
            className="form-control"
            value={formData.manifesto}
            onChange={handleChange}
            required
            rows="4"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit Application
        </button>
      </form>
    </div>
  );
}
