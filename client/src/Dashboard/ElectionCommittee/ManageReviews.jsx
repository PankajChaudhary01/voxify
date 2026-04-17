import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ManageReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchReviews = async () => {
    try {
      const res = await axios.get('https://voxify-ia09.onrender.com/api/review');
      setReviews(res.data);
    } catch (err) {
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const deleteReview = async (id) => {
    if (!window.confirm("Delete this review?")) return;

    try {
      await axios.delete(`https://voxify-ia09.onrender.com/api/review/${id}`);
      setReviews(prev => prev.filter(r => r._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const getScoreColor = (score) => {
    if (score >= 70) return 'green';
    if (score >= 40) return 'orange';
    return 'red';
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold">📊 Manage Reviews</h2>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-danger text-center">{error}</p>}

      {!loading && reviews.length === 0 && (
        <p className="text-center">No reviews found</p>
      )}

      <div className="row">
        {reviews.map((review) => (
          <div key={review._id} className="col-md-6 col-lg-4 mb-4">
            <div className="card shadow border-0 h-100" style={{ borderRadius: '15px' }}>
              <div className="card-body">

                <h5 className="fw-bold text-primary">
                  {review.candidate?.fullName}
                </h5>

                <p className="mb-1">
                  <strong>Election:</strong> {review.election?.title}
                </p>

                <p className="mb-1">
                  <strong>Reviewer:</strong> {review.reviewer?.fullName}
                </p>

                <hr />

                <p className="text-muted">
                  {review.reviewText}
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span
                    className="badge"
                    style={{
                      backgroundColor: getScoreColor(review.aiScore),
                      color: 'white',
                      padding: '8px 12px'
                    }}
                  >
                    AI Score: {review.aiScore}
                  </span>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteReview(review._id)}
                  >
                    Delete
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}