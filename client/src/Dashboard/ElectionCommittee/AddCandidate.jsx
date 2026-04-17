import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function AddCandidate() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    electionId: '',
    email: '',
    password: '',
    manifesto: '',
    image: null,
    electionCommitteeId: '',
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [elections, setElections] = useState([]);
  const [fileInputKey, setFileInputKey] = useState(Date.now()); // 👈 Add key
  const [successMessage, setSuccessMessage] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('loggedInUser');

    if (!storedUser) return;

    const user = JSON.parse(storedUser);

    if (user.role !== 'electionCommittee') return;

    const committeeId = user.id;

    // Save into formData
    setFormData(prev => ({
      ...prev,
      electionCommitteeId: committeeId
    }));

    // 🔥 Fetch elections for this committee
    axios
      .get(`https://voxify-ia09.onrender.com/api/elections/committee/${committeeId}`)
      .then(res => {
        const filtered = res.data.filter(
          e =>
            e.status === 'Upcoming' || e.status === 'Active'
        );
        setElections(filtered);
      })
      .catch(err => console.error('Failed to fetch elections:', err));

  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      const file = files[0];
      setFormData((prev) => ({ ...prev, image: file }));

      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      if (file) reader.readAsDataURL(file);
      else setImagePreview(null);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => data.append(key, value));

    try {
      await axios.post('https://voxify-ia09.onrender.com/api/candidates', data);
      setSuccessMessage('Candidate registered successfully!');
      // Reset form except electionCommitteeId
      setFormData((prev) => ({
        fullName: '',
        electionId: '',
        email: '',
        password: '',
        manifesto: '',
        image: null,
        electionCommitteeId: prev.electionCommitteeId,
      }));

      setImagePreview(null);
      setFileInputKey(Date.now());
      alert("Candidate registered successfully!");
      window.scrollTo(0, 0);
      navigate("/dashboard");
    } catch (err) {
      alert('Submission failed: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg p-4 rounded-4">
        <h3 className="text-center text-primary mb-4">🧑‍💼 Register New Candidate</h3>
        {successMessage && (
          <div className="alert alert-success">{successMessage}</div>
        )}
        <form onSubmit={handleSubmit} encType="multipart/form-data">
          <div className="row g-4">

            <div className="col-md-6">
              <label className="form-label fw-semibold">Full Name</label>
              <input
                type="text"
                name="fullName"
                className="form-control rounded-pill px-3"
                placeholder="Enter full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Election</label>
              <select
                name="electionId"
                className="form-select rounded-pill px-3"
                value={formData.electionId}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Election --</option>
                {elections.map((e) => (
                  <option key={e._id} value={e._id}>{e.title}</option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Email address</label>
              <input
                type="email"
                name="email"
                className="form-control rounded-pill px-3"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control rounded-pill px-3"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-semibold">Upload Profile Image</label>
              <input
                key={fileInputKey}
                type="file"
                name="image"
                accept="image/*"
                className="form-control rounded-pill px-3"
                onChange={handleChange}
                ref={fileInputRef}
                required
              />
            </div>

            {imagePreview && (
              <div className="col-md-4 text-center">
                <label className="form-label fw-semibold">Preview</label>
                <div className="card p-2 border shadow-sm rounded-3">
                  <img
                    src={imagePreview}
                    alt="Candidate Preview"
                    className="img-fluid rounded-3"
                    style={{ maxHeight: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            )}

            <div className="col-md-8">
              <label className="form-label fw-semibold">Manifesto</label>
              <textarea
                name="manifesto"
                rows="4"
                className="form-control rounded-4 px-3"
                placeholder="Write your agenda or goals..."
                value={formData.manifesto}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12 text-center mt-4">
              <button type="submit" className="btn btn-success px-5 py-2 rounded-pill shadow-sm">
                Submit Application
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
