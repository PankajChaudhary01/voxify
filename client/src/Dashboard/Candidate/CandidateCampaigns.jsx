import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaFacebookF, FaTwitter, FaInstagram, FaGlobe } from 'react-icons/fa';

export default function CandidateCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    manifesto: '',
    startDate: '',
    endDate: '',
    socialLinks: {},
  });
  const [files, setFiles] = useState([]);

  const candidateId = JSON.parse(localStorage.getItem('loggedInUser'))?.id;

  useEffect(() => {
    if (candidateId) {
      axios
        .get(`https://voxify-ia09.onrender.com/api/campaigns/${candidateId}`)
        .then((res) => setCampaigns(res.data));
    }
  }, [candidateId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('socialLinks.')) {
      const key = name.split('.')[1];
      setForm((prev) => ({
        ...prev,
        socialLinks: { ...prev.socialLinks, [key]: value },
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('candidateId', candidateId);
    Object.entries(form).forEach(([key, val]) => {
      if (key === 'socialLinks') {
        formData.append(key, JSON.stringify(val));
      } else {
        formData.append(key, val);
      }
    });
    Array.from(files).forEach((file) => formData.append('media', file));

    await axios.post('https://voxify-ia09.onrender.com/api/campaigns', formData);
    alert('Campaign created successfully');
    window.location.reload();
  };

  return (
    <div className="container py-5">
      <div className="mb-5">
        <h2 className="fw-bold text-primary mb-4">🎯 Create New Campaign</h2>
        <form onSubmit={handleSubmit} encType="multipart/form-data" className="bg-light p-4 rounded-4 shadow-sm">
          <div className="row g-3">
            <div className="col-md-6">
              <input type="text" name="title" className="form-control" placeholder="Campaign Title" onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <input type="file" className="form-control" multiple onChange={(e) => setFiles(e.target.files)} />
            </div>
            <div className="col-12">
              <textarea name="description" className="form-control" placeholder="Short Description" rows="2" onChange={handleChange} required />
            </div>
            <div className="col-12">
              <textarea name="manifesto" className="form-control" placeholder="Detailed Manifesto" rows="4" onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input type="date" name="startDate" className="form-control" onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <input type="date" name="endDate" className="form-control" onChange={handleChange} required />
            </div>
            <div className="col-md-6">
              <input type="url" name="socialLinks.facebook" className="form-control" placeholder="Facebook URL" onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input type="url" name="socialLinks.twitter" className="form-control" placeholder="Twitter URL" onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input type="url" name="socialLinks.instagram" className="form-control" placeholder="Instagram URL" onChange={handleChange} />
            </div>
            <div className="col-md-6">
              <input type="url" name="socialLinks.website" className="form-control" placeholder="Website" onChange={handleChange} />
            </div>
            <div className="col-12 text-end">
              <button className="btn btn-success px-4" type="submit">➕ Create Campaign</button>
            </div>
          </div>
        </form>
      </div>

      <hr className="my-5" />

      <h3 className="fw-bold text-dark mb-4">📢 Your Campaigns</h3>
      <div className="row g-4">
        {campaigns.map((c) => (
          <div className="col-md-6 col-lg-4" key={c._id}>
            <div className="card border-0 shadow-sm h-100 rounded-4">
              {c.media && c.media.length > 0 && (
                <img
                  src={`https://voxify-ia09.onrender.com/uploads/campaigns/${c.media[0]}`}
                  alt={c.title}
                  className="card-img-top rounded-top-4"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="fw-bold text-primary mb-2">{c.title}</h5>
                <p className="text-muted mb-2">{c.description}</p>
                <span className={`badge mb-3 ${c.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                  {c.status}
                </span>
                <div className="mt-auto d-flex gap-3 fs-5">
                  {c.socialLinks?.facebook && <a href={c.socialLinks.facebook} target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>}
                  {c.socialLinks?.twitter && <a href={c.socialLinks.twitter} target="_blank" rel="noopener noreferrer"><FaTwitter /></a>}
                  {c.socialLinks?.instagram && <a href={c.socialLinks.instagram} target="_blank" rel="noopener noreferrer"><FaInstagram /></a>}
                  {c.socialLinks?.website && <a href={c.socialLinks.website} target="_blank" rel="noopener noreferrer"><FaGlobe /></a>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
