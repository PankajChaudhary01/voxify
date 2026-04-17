import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function AddReviewer() {
const navigate=useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    reviewerId: '',
    electionCommitteeId: '',
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const [fileInputKey, setFileInputKey] = useState(Date.now());

  useEffect(() => {

    const generateReviewerId =
      () => `REV-${Math.floor(100000 + Math.random() * 900000)}`;

    const storedUser = localStorage.getItem('loggedInUser');
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;

    const committeeId = parsedUser?.id || '';

    setFormData(prev => ({
      ...prev,
      reviewerId: generateReviewerId(),
      electionCommitteeId: committeeId,
    }));

  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'image') {
      const file = files[0];
      setFormData(prev => ({ ...prev, image: file }));

      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);

      if (file) reader.readAsDataURL(file);
      else setImagePreview(null);

    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      for (const key in formData) {
        data.append(key, formData[key]);
      }

      await axios.post(
        'https://voxify-ia09.onrender.com/api/reviewers/register',
        data,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      alert('Reviewer registered successfully');

      const newReviewerId =
        `REV-${Math.floor(100000 + Math.random() * 900000)}`;

      setFormData(prev => ({
        fullName: '',
        email: '',
        password: '',
        reviewerId: newReviewerId,
        electionCommitteeId: prev.electionCommitteeId,
        image: null,
      }));

      setImagePreview(null);
      setFileInputKey(Date.now());
      window.scrollTo(0, 0);
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Failed to register reviewer');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 rounded-4">

        <h3 className="text-center text-primary mb-4">
          🧑‍⚖️ Register Reviewer
        </h3>

        <form onSubmit={handleSubmit} encType="multipart/form-data">

          <div className="row g-4">

            <div className="col-md-6">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-control"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Reviewer ID</label>
              <input
                type="text"
                name="reviewerId"
                className="form-control bg-light"
                value={formData.reviewerId}
                readOnly
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Upload Image</label>
              <input
                key={fileInputKey}
                type="file"
                name="image"
                accept="image/*"
                className="form-control"
                onChange={handleChange}
                ref={fileInputRef}
                required
              />
            </div>

            {imagePreview && (
              <div className="col-md-6 text-center">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="img-fluid rounded"
                  style={{ maxHeight: '150px' }}
                />
              </div>
            )}

            <div className="col-12 text-center">
              <button className="btn btn-primary px-5">
                Register Reviewer
              </button>
            </div>

          </div>
        </form>

      </div>
    </div>
  );
}