import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCalendarAlt, FaClock, FaChartBar } from 'react-icons/fa';

export default function Results() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [electionCommitteeId, setElectionCommitteeId] = useState();

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      // console.log(parsedUser.electionCommitteeId)
      setElectionCommitteeId(parsedUser.electionCommitteeId);
    }
  }, []);

  useEffect(() => {
      if (!electionCommitteeId) return;
    // axios.get('https://voxify-ia09.onrender.com/api/elections')
    axios.get(`https://voxify-ia09.onrender.com/api/reviewers/elections?electionCommitteeId=${electionCommitteeId}`)
      .then((res) => {
        // console.log(res.data)
        setElections(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load elections');
        setLoading(false);
      });
  }, [electionCommitteeId]);

  if (loading) {
    return <div className="container py-5 text-center"><h4>⏳ Loading elections...</h4></div>;
  }

  if (error) {
    return <div className="container py-5 text-danger text-center"><h4>{error}</h4></div>;
  }

  return (
    <div className="container py-5">
      <h2 className="mb-5 text-center fw-bold">📊 Live Election Results</h2>

      {elections.length === 0 ? (
        <p className="text-center text-muted">No elections available at this time.</p>
      ) : (
        <div className="row gy-4">
          {elections.map((election) => (
            <div className="col-md-6 col-lg-4" key={election._id}>
              <div
                className="card shadow border-0 h-100"
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '1rem',
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-primary mb-2">{election.title}</h5>
                  <p className="card-text text-muted mb-3">{election.description}</p>

                  <div className="mb-3">
                    <div className="d-flex align-items-center mb-2">
                      <FaCalendarAlt className="me-2 text-info" />
                      <span><strong>Start:</strong> {new Date(election.startDateTime).toLocaleDateString()}</span>
                    </div>
                    <div className="d-flex align-items-center mb-2">
                      <FaClock className="me-2 text-warning" />
                      <span><strong>End:</strong> {new Date(election.endDateTime).toLocaleDateString()}</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <FaChartBar className="me-2 text-success" />
                      <span><strong>Type:</strong> {election.electionType}</span>
                    </div>
                  </div>

                  <a
                    href={`/AIAnalytics/${election._id}`}
                    className="btn btn-outline-primary mt-auto fw-semibold"
                  >
                    🔍 View Live Results
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
