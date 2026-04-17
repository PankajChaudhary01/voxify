import React from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaUserPlus, FaSignInAlt } from 'react-icons/fa';

export default function GuestDashboard() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1>Welcome to Voxify Voting Platform</h1>
        <p className="lead text-muted">
          Participate in your community's elections easily and securely.
        </p>
      </div>

      <div className="row justify-content-center gy-4">
        {/* Available Elections */}
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm hover-shadow">
            <div className="card-body d-flex align-items-center">
              <FaUsers size={40} className="text-primary me-3" />
              <div className="flex-grow-1">
                <h5 className="card-title mb-2">Available Elections</h5>
                <p className="card-text text-muted mb-3">
                  Explore ongoing and upcoming elections you can participate in once you register.
                </p>
                <Link to="/guest/elections" className="btn btn-primary">
                  View Elections
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Create an Account */}
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm hover-shadow">
            <div className="card-body d-flex align-items-center">
              <FaUserPlus size={40} className="text-success me-3" />
              <div className="flex-grow-1">
                <h5 className="card-title mb-2">Create an Account</h5>
                <p className="card-text text-muted mb-3">
                  Register now to cast your vote, apply as a candidate, and track election results.
                </p>
                <Link to="/signup" className="btn btn-success">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Already a Member */}
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm hover-shadow">
            <div className="card-body d-flex align-items-center">
              <FaSignInAlt size={40} className="text-info me-3" />
              <div className="flex-grow-1">
                <h5 className="card-title mb-2">Already a Member?</h5>
                <p className="card-text text-muted mb-3">
                  Login to access your voter dashboard, view your applications and voting history.
                </p>
                <Link to="/login" className="btn btn-outline-info">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <small className="text-muted">
          © {new Date().getFullYear()} Voxify Voting Platform. All rights reserved.
        </small>
      </div>

      <style>{`
        .hover-shadow:hover {
          box-shadow: 0 0 15px rgba(0, 123, 255, 0.4);
          transition: box-shadow 0.3s ease-in-out;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
