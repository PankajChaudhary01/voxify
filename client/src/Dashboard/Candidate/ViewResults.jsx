import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCalendarAlt, FaClock, FaChartBar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function ViewResults() {

  const navigate = useNavigate();
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [electionCommitteeId, setElectionCommitteeId] = useState();

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setElectionCommitteeId(parsedUser.electionCommitteeId);
    }
  }, []);

  useEffect(() => {
    if (!electionCommitteeId) return;
    axios
      .get(`https://voxify-ia09.onrender.com/api/candidates/elections?electionCommitteeId=${electionCommitteeId}`)
      .then((res) => {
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
        <div className="row">
          {elections.map((election) => (
            <div key={election._id} className="col-md-6 col-lg-4 mb-4">

              <div
                className="card shadow border-0 h-100"
                style={{ borderRadius: '15px', cursor: 'pointer' }}
                onClick={() => navigate(`/results/${election._id}`)} // ✅ full card clickable
              >
                <div className="card-body">

                  <h5 className="fw-bold text-primary">{election.title}</h5>
                  <p className="text-muted">{election.description}</p>

                  <div className="mt-3">
                    <div className="d-flex align-items-center mb-2">
                      <FaCalendarAlt className="me-2 text-info" />
                      <span>
                        {new Date(election.startDateTime).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="d-flex align-items-center mb-2">
                      <FaClock className="me-2 text-warning" />
                      <span>
                        {new Date(election.endDateTime).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="d-flex align-items-center">
                      <FaChartBar className="me-2 text-success" />
                      <span>{election.electionType}</span>
                    </div>
                  </div>

                  {/* ✅ Button inside card */}
                  <button
                    className="btn btn-outline-primary mt-3 w-100"
                    onClick={(e) => {
                      e.stopPropagation(); // 🔥 IMPORTANT (prevent card click)
                      navigate(`/AIAnalytics/${election._id}`);
                    }}
                  >
                    🤖 View AI Analytics
                  </button>

                </div>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
