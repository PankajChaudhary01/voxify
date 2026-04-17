import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://voxify-ia09.onrender.com/api';

const USER_ROLE = 'electionCommittee';

function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: "electionCommittee",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState({ error: null, success: null });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
    if (apiResponse.error || apiResponse.success) setApiResponse({ error: null, success: null });
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(!showConfirmPassword);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 3)
      newErrors.fullName = 'Full Name must be at least 3 characters';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.toLowerCase()))
      newErrors.email = 'Valid email is required';
    if (!formData.role) newErrors.role = 'Please select your role';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password))
      newErrors.password = 'Password needs uppercase, lowercase, & number';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiResponse({ error: null, success: null });

    if (!validateForm()) return;

    setLoading(true);
    try {
      const dataToSubmit = {
        ...formData,
        email: formData.email.toLowerCase(),
      };

      const response = await axios.post(`${API_BASE_URL}/auth/register`, dataToSubmit);

      let successMsg = 'Election Committee account created.';
      setApiResponse({ success: successMsg, error: null });

      setFormData({ fullName: '', email: '', password: '', confirmPassword: '', role: "electionCommittee" });

    } catch (err) {
      if (err.response?.data?.errors) {
        const backendErrors = {};
        let generalError = '';
        err.response.data.errors.forEach(error => {
          if (error.param) backendErrors[error.param] = error.msg;
          else generalError += error.msg + ' ';
        });
        setErrors(prev => ({ ...prev, ...backendErrors }));
        if (generalError.trim()) setApiResponse({ error: generalError.trim(), success: null });
        else if (!Object.keys(backendErrors).length && err.response.data.errors.length > 0) {
          setApiResponse({ error: err.response.data.errors.map(e => e.msg).join(' '), success: null });
        }
      } else if (err.response?.data?.msg) {
        setApiResponse({ error: err.response.data.msg, success: null });
      } else {
        setApiResponse({ error: 'Registration failed. Please try again later.', success: null });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#f8f9fa' }} className="min-vh-100 d-flex align-items-center justify-content-center py-4">
      <div className="col-12 col-lg-6">
        <div className="card shadow-lg border-0 rounded-3">
          <div className="card-body p-4 p-sm-5">
            <div className="text-center mb-4">
              <h1 className="h3 mb-3 fw-bold">Register as Election Committee</h1>
              <p className="text-muted">Manage and monitor elections securely on Voxify.</p>
            </div>

            {apiResponse.error && <div className="alert alert-danger text-center small p-2">{apiResponse.error}</div>}
            {apiResponse.success && <div className="alert alert-success text-center small p-2">{apiResponse.success}</div>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3 form-floating">
                <input type="text" className={`form-control ${errors.fullName ? 'is-invalid' : ''}`} id="signupFullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" disabled={loading} autoComplete="name" />
                <label htmlFor="signupFullName"><i className="bi bi-person-fill me-2"></i>Full Name (Official)</label>
                {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
              </div>

              <div className="mb-3 form-floating">
                <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} id="signupEmail" name="email" value={formData.email} onChange={handleChange} placeholder="email@example.com" disabled={loading} autoComplete="email"/>
                <label htmlFor="signupEmail"><i className="bi bi-envelope-fill me-2"></i>Official Email Address</label>
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3 form-floating input-group">
                <input type={showPassword ? 'text' : 'password'} className={`form-control ${errors.password ? 'is-invalid' : ''}`} id="signupPassword" name="password" value={formData.password} onChange={handleChange} placeholder="Password" disabled={loading} autoComplete="new-password"/>
                <label htmlFor="signupPassword"><i className="bi bi-lock-fill me-2"></i>Password</label>
                <button className="btn btn-outline-secondary" type="button" onClick={togglePasswordVisibility} disabled={loading} aria-label={showPassword ? "Hide password" : "Show password"}>
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              <div className="mb-4 form-floating input-group">
                <input type={showConfirmPassword ? 'text' : 'password'} className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`} id="signupConfirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" disabled={loading} autoComplete="new-password"/>
                <label htmlFor="signupConfirmPassword"><i className="bi bi-shield-lock-fill me-2"></i>Confirm Password</label>
                <button className="btn btn-outline-secondary" type="button" onClick={toggleConfirmPasswordVisibility} disabled={loading} aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}>
                  <i className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
                {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
              </div>

              <div className="d-grid mt-4 mb-3">
                <button type="submit" className="btn btn-primary btn-lg fw-bold" disabled={loading}>
                  {loading ? <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Signing Up...</> : <><i className="bi bi-person-plus-fill me-2"></i>Sign Up</>}
                </button>
              </div>

              <div className="text-center">
                <p className="small text-muted">
                  Already have an Election Committee account? <Link to="/login" className="fw-medium">Sign in here</Link>
                </p>
              </div>

              {/* <p className="mt-3 mb-0 text-warning text-center small">
                <i className="bi bi-info-circle-fill me-1"></i>
                Your Election Committee account will be reviewed by Voxify Admin before full access is granted.
              </p> */}
            </form>
          </div>
        </div>
        <p className="mt-4 mb-3 text-muted text-center">© Voxify {new Date().getFullYear()}</p>
      </div>
    </div>
  );
}

export default SignUp;
