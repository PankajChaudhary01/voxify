import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCalendarAlt, FaChartBar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Results() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    try {
      const storedUser = localStorage.getItem('loggedInUser');
      const user = storedUser ? JSON.parse(storedUser) : {};
      const committeeId = user?.id || '';

      const res = await axios.get(`https://voxify-ia09.onrender.com/api/elections/committee/${committeeId}`);
      const filtered = res.data.filter(
        e => e.electionCommitteeId?.toString() === committeeId
      );

      setElections(filtered);
    } catch (err) {
      console.error('Error fetching elections:', err);
    } finally {
      setLoading(false); // ✅ VERY IMPORTANT
    }
  };
  if (loading) {
    return <div className="container py-5 text-center"><h4>⏳ Loading elections...</h4></div>;
  }

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-5">📊 Select Election for AI Analytics</h2>

      {elections.length === 0 ? (
        <p className="text-center text-muted">No elections found</p>
      ) : (
        <div className="row">
          {elections.map((election) => (
            <div key={election._id} className="col-md-6 col-lg-4 mb-4">
              <div
                className="card shadow border-0 h-100"
                style={{ borderRadius: '15px', cursor: 'pointer' }}
                onClick={() => navigate(`/ai-analytics/${election._id}`)}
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

                    <div className="d-flex align-items-center">
                      <FaChartBar className="me-2 text-success" />
                      <span>{election.electionType}</span>
                    </div>
                  </div>

                  <button
                    className="btn btn-outline-primary mt-3 w-100"
                    onClick={(e) => {
                      e.stopPropagation(); // prevent card click conflict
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