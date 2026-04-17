import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCalendarAlt, FaClock, FaChartBar } from 'react-icons/fa';

export default function ViewElections() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('https://voxify-ia09.onrender.com/api/elections')
      .then((res) => {
        setElections(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load elections');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container py-5"><h3>Loading elections...</h3></div>;
  if (error) return <div className="container py-5 text-danger"><h3>{error}</h3></div>;

  return (
    <div className="container py-5">
      <h2 className="mb-4">Available Elections (Guest View)</h2>
      {elections.length === 0 ? (
        <p>No elections available at this time.</p>
      ) : (
        <div className="row gy-4">
          {elections.map((election) => (
            <div className="col-md-6 col-lg-4" key={election._id}>
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{election.title}</h5>
                  <p className="card-text text-muted flex-grow-1">{election.description}</p>
                  <ul className="list-unstyled mb-3">
                    <li><FaCalendarAlt className="me-2 text-primary" /> Start: {new Date(election.startDateTime).toLocaleDateString()}</li>
                    <li><FaClock className="me-2 text-secondary" /> End: {new Date(election.endDateTime).toLocaleDateString()}</li>
                    <li><FaChartBar className="me-2 text-success" /> Type: {election.electionType}</li>
                  </ul>
                  {/* Only View Results button for guests */}
                  <a
                    href={`/AIAnalytics/${election._id}`}
                    className="btn btn-outline-info mt-auto"
                  >
                    View Live Results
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
