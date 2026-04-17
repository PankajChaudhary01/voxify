import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://voxify-ia09.onrender.com/api';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '', role: 'electionCommittee' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
    if (apiError) setApiError(null);
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleRoleSelect = (selectedRole) => {
    setFormData((prev) => ({ ...prev, role: selectedRole }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.toLowerCase()))
      newErrors.email = 'Valid email is required';
    if (!formData.password)
      newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);
    if (!validateForm()) return;

    setLoading(true);

    let endpoint = '';
    if (formData.role === 'electionCommittee') {
      endpoint = `${API_BASE_URL}/auth/login`;
    } else if (formData.role === 'candidate') {
      endpoint = `${API_BASE_URL}/candidates/login`;
    } else {
      endpoint = `${API_BASE_URL}/reviewers/login`;
    }

    try {
      const response = await axios.post(endpoint, {
        email: formData.email.toLowerCase(),
        password: formData.password,
      });
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('loggedInUser', JSON.stringify(response.data.user));
      localStorage.setItem('userRole', formData.role);

      if (formData.role === 'electionCommittee') {
        navigate('/dashboard');
      } else if (formData.role === 'candidate') {
        navigate('/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.msg || 'Login failed. Please try again.';
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userRole');
    navigate('/dashboard');
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-4">
      <div className="col-12 col-lg-6">
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-5">
            <div className="text-center mb-4">
              <h1 className="h3 fw-bold">Sign In to Voxify</h1>
            </div>

            {apiError && <div className="alert alert-danger text-center small">{apiError}</div>}

            {/* Role Selection Buttons */}
            <div className="mb-4 text-center">
              <div className="btn-group w-100" role="group" aria-label="Role selection">
                <button
                  type="button"
                  className={`btn ${formData.role === 'electionCommittee' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleRoleSelect('electionCommittee')}
                  disabled={loading}
                >
                  <i className="bi bi-shield-lock me-1"></i> Election Committee
                </button>
                <button
                  type="button"
                  className={`btn ${formData.role === 'candidate' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleRoleSelect('candidate')}
                  disabled={loading}
                >
                  <i className="bi bi-person-lines-fill me-1"></i> Candidate
                </button>
                <button
                  type="button"
                  className={`btn ${formData.role === 'voter' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => handleRoleSelect('voter')}
                  disabled={loading}
                >
                  <i className="bi bi-person-badge me-1"></i> Voter
                </button>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} noValidate>
              <div className="mb-3 form-floating">
                <input
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  id="loginEmail"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  disabled={loading}
                  autoComplete="email"
                />
                <label htmlFor="loginEmail">
                  <i className="bi bi-envelope-fill me-2"></i>Email Address
                </label>
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3 form-floating position-relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  id="loginPassword"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  disabled={loading}
                  autoComplete="current-password"
                />
                <label htmlFor="loginPassword">
                  <i className="bi bi-lock-fill me-2"></i>Password
                </label>
                <button
                  className="btn btn-sm btn-outline-secondary position-absolute top-50 end-0 translate-middle-y me-2"
                  type="button"
                  onClick={togglePasswordVisibility}
                  disabled={loading}
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              {/* <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" />
                  <label className="form-check-label small" htmlFor="rememberMe">Remember me</label>
                </div>
                <Link to="/forgot-password" className="small text-decoration-none">Forgot password?</Link>
              </div> */}

              <div className="d-grid mb-3">
                <button type="submit" className="btn btn-primary btn-lg fw-bold" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Signing In...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right me-2"></i>Sign In
                    </>
                  )}
                </button>
              </div>

              <div className="d-grid mb-4">
                <button type="button" className="btn btn-outline-secondary" onClick={handleGuestLogin} disabled={loading}>
                  <i className="bi bi-person-bounding-box me-2"></i>Continue as Guest
                </button>
              </div>

              <div className="text-center">
                <p className="small text-muted">
                  Don’t have an account? <Link to="/signup" className="fw-medium">Sign up here</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
        <p className="mt-4 mb-3 text-muted text-center">© Voxify {new Date().getFullYear()}</p>
      </div>
    </div>
  );
}

export default Login;
