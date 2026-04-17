import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function VotingHistory() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const voterId = JSON.parse(localStorage.getItem("loggedInUser"))?.id;

  useEffect(() => {
    const fetchVotingHistory = async () => {
      try {
        const res = await axios.get(`https://voxify-ia09.onrender.com/api/reviewers/${voterId}/votingHistory`);
        console.log(res);
        setHistory(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load voting history.');
      }
    };

    fetchVotingHistory();
  }, [voterId]);

  return (
    <>
      <style>{`
        .history-container {
          padding: 40px 20px;
        }
        .history-card {
          border-left: 5px solid #007bff;
          transition: box-shadow 0.3s ease-in-out;
        }
        .history-card:hover {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        .history-title {
          color: #007bff;
          font-weight: bold;
        }
        .history-time {
          font-size: 0.85rem;
          color: #6c757d;
        }
        .history-label {
          font-weight: 500;
        }
      `}</style>

      <div className="container history-container">
        <h2 className="text-center history-title mb-4">Your Review History</h2>

        {error && <div className="alert alert-danger text-center">{error}</div>}

        {history.length === 0 ? (
          <div className="text-center text-muted">No review history available.</div>
        ) : (
          <div className="row">
            {history.map((vote) => (
              <div className="col-md-6 mb-4" key={vote._id}>
                <div className="card history-card shadow-sm">
                  <div className="card-body">

                    <div className="d-flex justify-content-between align-items-start">
                      <h5 className="mb-1">
                        {vote.election?.title || 'Untitled Election'}
                      </h5>
                      <span className="history-time">
                        {new Date(vote.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <p className="mb-1">
                      <span className="history-label">Type:</span>{' '}
                      {vote.election?.electionType}
                    </p>

                    <p className="mb-1">
                      <span className="history-label">Reviewed:</span>{' '}
                      <span className="text-primary">
                        {vote.candidate?.fullName || 'Unknown Candidate'}
                      </span>
                    </p>

                    {vote.candidate?.manifesto && (
                      <p className="mb-1">
                        <span className="history-label">Manifesto:</span>{' '}
                        {vote.candidate.manifesto}
                      </p>
                    )}

                    <p className="mb-1">
                      <span className="history-label">Your Review:</span>{' '}
                      {vote.reviewText}
                    </p>

                    <p className="mb-0">
                      <span className="history-label">AI Score:</span>{' '}
                      <span className="badge bg-success">{vote.aiScore}</span>
                    </p>

                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
