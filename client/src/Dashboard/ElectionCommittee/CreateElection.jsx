import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function CreateElection() {

  const [committeeId, setCommitteeId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCommitteeId(user.id);
    }
  }, []);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    electionType: '',
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    allowReviews: true,
    scoringMethod: 'AverageScore',
    isPublic: true
  });

  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });

    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!committeeId) {
      setErrorMessage('Committee ID not found. Please login again.');
      return;
    }

    const startDateTime = new Date(`${formData.startDate}T${formData.startTime}`);
    const endDateTime = new Date(`${formData.endDate}T${formData.endTime}`);

    if (endDateTime <= startDateTime) {
      setErrorMessage('End date must be after start date');
      return;
    }

    const payload = {
      title: formData.title,
      description: formData.description,
      electionType: formData.electionType,
      electionCommitteeId: committeeId,
      startDateTime,
      endDateTime,
      allowReviews: formData.allowReviews,
      scoringMethod: formData.scoringMethod,
      isPublic: formData.isPublic
    };

    try {
      const response = await axios.post(
        'https://voxify-ia09.onrender.com/api/elections',
        payload
      );

      if (response.status === 201 || response.status === 200) {

        setSuccessMessage('Election created successfully!');

        setTimeout(() => {
          setSuccessMessage('');
        }, 3000);

        // 🔥 Reset form
        setFormData({
          title: '',
          description: '',
          electionType: '',
          startDate: '',
          startTime: '',
          endDate: '',
          endTime: '',
          allowReviews: true,
          scoringMethod: 'AverageScore',
          isPublic: true
        });
        alert("Election created successfully!");
        window.scrollTo(0, 0);
        navigate("/dashboard");
      }
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        'Failed to create election. Please try again.'
      );
    }
  };

  const electionTypes = [
    "Association Election",
    "Housing Society Voting",
    "Political Voting",
    "Shareholder Voting",
    "Club Voting",
    "Student Voting",
    "Corporate Voting",
    "NGO Voting",
    "Government Elections"
  ];

  return (
    <div className="container mt-5">
      <div className="col-md-8 offset-md-2">
        <h2 className="mb-4 text-center">Create New Election</h2>

        {successMessage && <div className="alert alert-success">{successMessage}</div>}
        {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

        <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">

          <input
            type="text"
            name="title"
            className="form-control mb-3"
            placeholder="Election Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <select
            className="form-select mb-3"
            name="electionType"
            value={formData.electionType}
            onChange={handleChange}
            required
          >
            <option value="">Select Election Type</option>
            {electionTypes.map((type, i) => (
              <option key={i}>{type}</option>
            ))}
          </select>

          <textarea
            name="description"
            className="form-control mb-3"
            placeholder="Description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            required
          />

          {/* Date Time */}


          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                name="startDate"
                className="form-control"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-2">
              <label className="form-label">Start Time</label>
              <input
                type="time"
                name="startTime"
                className="form-control"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>


          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">End Date</label>
              <input
                type="date"
                name="endDate"
                className="form-control"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-2">
              <label className="form-label">End Time</label>
              <input
                type="time"
                name="endTime"
                className="form-control"
                value={formData.endTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* NEW OPTIONS */}

          <div className="form-check mb-2">
            <input type="checkbox" name="allowReviews"
              checked={formData.allowReviews}
              onChange={handleChange}
              className="form-check-input" />
            <label className="form-check-label">
              Allow Candidate Reviews
            </label>
          </div>

          <div className="mb-3">
            <label>Scoring Method</label>
            <select name="scoringMethod"
              className="form-select"
              value={formData.scoringMethod}
              onChange={handleChange}>
              <option value="AverageScore">Average Score</option>
              <option value="WeightedScore">Weighted Score</option>
            </select>
          </div>

          <div className="form-check mb-3">
            <input type="checkbox" name="isPublic"
              checked={formData.isPublic}
              onChange={handleChange}
              className="form-check-input" />
            <label className="form-check-label">
              Public Election
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={!committeeId}
          >
            Create Election
          </button>

        </form>
      </div>
    </div>
  );
}