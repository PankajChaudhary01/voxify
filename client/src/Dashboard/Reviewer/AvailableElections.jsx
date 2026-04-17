import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AvailableElections() {
  const navigate = useNavigate();
  const [elections, setElections] = useState([]);
  const [error, setError] = useState('');
  const [selectedElection, setSelectedElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);
  const [electionCommitteeId, setElectionCommitteeId] = useState();
  const [votedElectionIds, setVotedElectionIds] = useState([]);
  const [voterId, setVoterId] = useState(null);
  const [reviewLoading, setReviewLoading] = useState({});
  const [voteMessage, setVoteMessage] = useState('');
  const [selectedCandidateDetails, setSelectedCandidateDetails] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [voterStatus, setVoterStatus] = useState('');
  const [reviewText, setReviewText] = useState({});
  const [reviewedCandidates, setReviewedCandidates] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setElectionCommitteeId(parsedUser.electionCommitteeId);
      setVoterId(parsedUser.id);
    }
  }, []);

  useEffect(() => {
    if (!electionCommitteeId) return;
    axios.get(`https://voxify-ia09.onrender.com/api/reviewers/elections?electionCommitteeId=${electionCommitteeId}`)
      .then(res => setElections(res.data))
      .catch(() => setError('Failed to load elections.'));
  }, [electionCommitteeId]);

  useEffect(() => {
    if (!voterId) return;
    axios.get(`https://voxify-ia09.onrender.com/api/reviewers/${voterId}`)
      .then(res => {
        setVotedElectionIds(res.data.hasVoted || []);
        setVoterStatus(res.data.status);
      })
      .catch(() => console.warn('Failed to fetch voter info'));
  }, [voterId]);

  useEffect(() => {
    if (!voterId) return;

    axios.get(`https://voxify-ia09.onrender.com/api/reviewers/my-reviews/${voterId}`)
      .then(res => {
        const ids = res.data.map(r => r.candidate);
        setReviewedCandidates(ids);
      })
      .catch(() => console.warn("Failed to fetch reviews"));
  }, [voterId]);



  const fetchCandidates = async (electionId) => {
    setLoadingCandidates(true);
    setSelectedElection(electionId);
    try {
      const res = await axios.get(`https://voxify-ia09.onrender.com/api/reviewers/elections/${electionId}/candidates`);
      setCandidates(res.data);
    } catch (err) {
      console.error('Failed to load candidates', err);
      setCandidates([]);
    } finally {
      setLoadingCandidates(false);
    }
  };

  const handleReview = async (candidateId) => {
    const text = reviewText[candidateId];

    if (!text) {
      setVoteMessage("❌ Please write a review");
      return;
    }

    try {
      // 🔥 Start loading for this specific candidate
      setReviewLoading(prev => ({ ...prev, [candidateId]: true }));

      await axios.post('https://voxify-ia09.onrender.com/api/reviewers/submit-review', {
        reviewer: voterId,
        candidate: candidateId,
        election: selectedElection,
        reviewText: text
      });

      setVoteMessage("✅ Review submitted!");

      setReviewedCandidates(prev => [...prev, candidateId]);

      setReviewText(prev => ({
        ...prev,
        [candidateId]: ''
      }));

    } catch (err) {
      console.error(err);
      setVoteMessage("❌ Failed to submit review");
    } finally {
      // 🔥 Stop loading
      setReviewLoading(prev => ({ ...prev, [candidateId]: false }));
    }
  };
  const viewCandidateProfile = async (candidateId) => {
    try {
      const res = await axios.get(`https://voxify-ia09.onrender.com/api/candidates/candidateProfile/${candidateId}`);
      setSelectedCandidateDetails(res.data);
      setShowProfileModal(true);
    } catch (err) {
      console.error("Failed to load candidate profile", err);
    }
  };

  const now = new Date();
  const filteredElections = elections.filter(e => new Date(e.endDateTime) >= now);

  return (
    <div className="container py-5">
      <h2 className="mb-5 text-center fw-bold">🗳️ Available Elections</h2>
      {error && <div className="alert alert-danger text-center">{error}</div>}
      {voteMessage && <div className="alert alert-info text-center">{voteMessage}</div>}
      {voterStatus && voterStatus !== "Approved" && (
        <div className="alert alert-warning text-center">
          Your voter registration status is <strong>{voterStatus}</strong>. You cannot vote until approved.
        </div>
      )}

      {filteredElections.length === 0 ? (
        <p className="text-center">No current or upcoming elections available.</p>
      ) : (
        <div className="row">
          {filteredElections.map((election) => {
            const start = new Date(election.startDateTime);
            const end = new Date(election.endDateTime);
            const isOngoing = now >= start && now <= end;

            return (
              <div key={election._id} className="col-md-6 col-lg-4 mb-4">
                <div
                  className="card shadow border-0 h-100"
                  style={{ borderRadius: '16px', cursor: 'pointer', transition: 'transform 0.2s' }}
                  onClick={() => fetchCandidates(election._id)}
                >
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{election.title}</h5>
                    <p className="card-text text-muted">{election.description}</p>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="badge bg-primary">{election.electionType}</span>
                      <span className={`badge ${isOngoing ? 'bg-success' : 'bg-secondary'}`}>
                        {isOngoing ? 'Live' : 'Upcoming'}
                      </span>
                    </div>
                    <p className="text-muted small mb-0">
                      🕒 {start.toLocaleString()} - {end.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedElection && (
        <div className="mt-5">
          <h3 className="mb-4 text-center fw-bold">👤 Candidates</h3>
          {loadingCandidates ? (
            <p className="text-center">Loading candidates...</p>
          ) : candidates.length === 0 ? (
            <p className="text-center">No candidates found for this election.</p>
          ) : (
            <div className="row">
              {candidates.map((candidate) => {
                const hasVoted = votedElectionIds.includes(selectedElection);
                const alreadyReviewed = reviewedCandidates.includes(candidate._id);
                const electionData = elections.find(e => e._id === selectedElection);

                const start = new Date(electionData?.startDateTime);
                const end = new Date(electionData?.endDateTime);
                const now = new Date();

                const isOngoing = now >= start && now <= end;
                const isCandidateApproved = candidate.status === 'Approved';
                const canReview =
                  isOngoing &&
                  isCandidateApproved &&
                  voterStatus === 'Approved' &&
                  !alreadyReviewed;
                return (
                  <div className="col-md-6 col-lg-4 mb-4" key={candidate._id}>
                    <div className="card border-0 shadow h-100" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                      <img
                        src={`https://voxify-ia09.onrender.com/uploads/candidates/${candidate.image}`}
                        alt={candidate.fullName}
                        className="card-img-top"
                        style={{ height: '400px', objectFit: 'cover' }}
                      />
                      <div className="card-body d-flex flex-column text-center">
                        <h5 className="card-title fw-bold text-dark">{candidate.fullName}</h5>
                        <p className="card-text text-muted flex-grow-1" style={{ fontSize: '0.95rem' }}>
                          {candidate.manifesto}
                        </p>
                        <textarea
                          disabled={!canReview}
                          className="form-control mb-2"
                          placeholder={
                            !isOngoing
                              ? "Election not started"
                              : !isCandidateApproved
                                ? "Candidate not approved"
                                : alreadyReviewed
                                  ? "Already reviewed"
                                  : "Write your review..."
                          }
                          value={reviewText[candidate._id] || ''}
                          onChange={(e) =>
                            setReviewText(prev => ({
                              ...prev,
                              [candidate._id]: e.target.value
                            }))
                          }
                        />

                        <button
                          className="btn btn-primary"
                          onClick={() => handleReview(candidate._id)}
                          disabled={!canReview || reviewLoading[candidate._id]}
                        >
                          {reviewLoading[candidate._id] ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2"></span>
                              Submitting...
                            </>
                          ) : (
                            !isOngoing
                              ? 'Election Not Started'
                              : !isCandidateApproved
                                ? 'Not Approved'
                                : voterStatus !== 'Approved'
                                  ? 'Not Allowed'
                                  : alreadyReviewed
                                    ? 'Already Reviewed'
                                    : 'Submit Review'
                          )}
                        </button>
                        <button
                          className="btn btn-outline-secondary mt-2"
                          onClick={() => viewCandidateProfile(candidate._id)}
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {showProfileModal && selectedCandidateDetails && (
        <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedCandidateDetails.fullName}'s Profile</h5>
                <button type="button" className="btn-close" onClick={() => setShowProfileModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="text-center mb-4">
                  <img
                    src={`https://voxify-ia09.onrender.com/uploads/candidates/${selectedCandidateDetails.image}`}
                    alt="Candidate"
                    className="img-fluid rounded"
                    style={{ maxHeight: '300px', objectFit: 'cover' }}
                  />
                </div>
                <p><strong>Manifesto:</strong> {selectedCandidateDetails.manifesto}</p>
                <hr />
                <h6 className="fw-bold">📢 Campaigns</h6>
                {selectedCandidateDetails.campaigns?.length > 0 ? (
                  <ul>
                    {selectedCandidateDetails.campaigns.map((camp, index) => (
                      <li key={index}><strong>{camp.title}</strong>: {camp.description}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">No campaigns listed.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
