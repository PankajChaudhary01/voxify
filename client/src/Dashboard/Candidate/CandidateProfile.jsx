import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function CandidateProfile() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCandidate = async () => {
      try {
        const res = await axios.get(`https://voxify-ia09.onrender.com/api/candidates/${id}`);
        setCandidate(res.data);
      } catch (err) {
        console.error("Error fetching candidate profile:", err);
        setError("Failed to load candidate profile.");
      }
    };

    fetchCandidate();
  }, [id]);

  if (error) {
    return <div className="container py-5 text-center text-danger">{error}</div>;
  }

  if (!candidate) {
    return <div className="container py-5 text-center">Loading profile...</div>;
  }

  return (
    <div className="container py-5">
      <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>← Back</button>
      <div className="card shadow border-0 p-4">
        <div className="row">
          <div className="col-md-5 text-center">
            <img
              src={`https://voxify-ia09.onrender.com/uploads/candidates/${candidate.image}`}
              alt={candidate.fullName}
              className="img-fluid rounded"
              style={{ maxHeight: '400px', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-7">
            <h2 className="fw-bold">{candidate.fullName}</h2>
            <p className="text-muted">{candidate.manifesto}</p>
            <hr />
            <h4 className="fw-bold mb-3">📢 Campaigns</h4>
            {candidate.campaigns?.length > 0 ? (
              <ul>
                {candidate.campaigns.map((camp, i) => (
                  <li key={i}>
                    <strong>{camp.title}</strong>: {camp.description}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">No campaigns listed.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
