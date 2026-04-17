import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://voxify-ia09.onrender.com/api';

const imgPath = "https://voxify-ia09.onrender.com/uploads";

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      const { id, role } = parsedUser;

      let endpoint = '';
      switch (role) {
        case 'voter':
          endpoint = `/auth/getvoterProfile/${id}`;
          break;
        case 'candidate':
          endpoint = `/auth/getcandidateProfile/${id}`;
          break;
        case 'electionCommittee':
          endpoint = `/auth/getcommitteeProfile/${id}`;
          break;
        default:
          setError("Unknown user role");
          setLoading(false);
          return;
      }

      axios.get(`${API_BASE_URL}${endpoint}`)
        .then((response) => {
          setUserData({ ...response.data, role }); // include role for display
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching profile:", err);
          setError("Failed to load profile.");
          setLoading(false);
        });
    } else {
      setError("No user is logged in.");
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (error) {
    return <p className="text-danger text-center mt-4">{error}</p>;
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                {userData.image ? (
                  <img src={`${imgPath}/${userData.role}s/${userData.image}`} alt="User" className="rounded-circle shadow" width="100" height="110" />
                ) : (
                  <i className="bi bi-person-circle text-secondary" style={{ fontSize: "4rem" }}></i>
                )}
                <h3 className="mt-3 text-primary fw-bold">
                  {userData.fullName || userData.name}
                </h3>
                <p className="text-muted">{userData.email}</p>
              </div>

              <ul className="list-group list-group-flush mb-3">
                {userData.voterId && (
                  <li className="list-group-item">
                    <i className="bi bi-card-heading me-2 text-secondary"></i>
                    <strong>Voter ID:</strong> {userData.voterId}
                  </li>
                )}
                {userData.status && (
                  <li className="list-group-item">
                    <i className="bi bi-shield-check me-2 text-secondary"></i>
                    <strong>Status:</strong>{' '}
                    <span className={`badge bg-${getStatusColor(userData.status)}`}>
                      {userData.status}
                    </span>
                  </li>
                )}
                <li className="list-group-item">
                  <i className="bi bi-person-badge-fill me-2 text-secondary"></i>
                  <strong>Role:</strong>{' '}
                  <span className={`badge bg-${getRoleColor(userData.role)} text-capitalize`}>
                    {userData.role}
                  </span>
                </li>
                <li className="list-group-item">
                  <i className="bi bi-clock-history me-2 text-secondary"></i>
                  <strong>Registered:</strong> {new Date(userData.createdAt).toLocaleDateString()}
                </li>
              </ul>

              <div className="text-center">
                <i className="bi bi-check-circle-fill text-success fs-5"></i>
                <p className="text-muted mt-2 mb-0">Profile loaded successfully.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helpers
function getRoleColor(role) {
  switch (role) {
    case 'voter': return 'success';
    case 'candidate': return 'warning';
    case 'electionCommittee': return 'primary';
    case 'admin': return 'danger';
    default: return 'secondary';
  }
}

function getStatusColor(status) {
  switch (status) {
    case 'Active': return 'success';
    case 'Inactive': return 'secondary';
    case 'Blocked': return 'danger';
    case 'Approved': return 'info';
    case 'Rejected': return 'warning';
    default: return 'dark';
  }
}
