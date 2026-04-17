import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function VoterDashboard() {
  const [voterId, setVoterId] = useState(null);
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setVoterId(parsedUser.id);
    }
  }, []);

  useEffect(() => {
    const featureList = [
      {
        icon: 'bi-check2-square',
        title: 'Available Elections',
        description: 'Participate in currently active elections.',
        link: '/Reviewer/elections',
        color: 'bg-gradient-primary'
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'View Results',
        description: 'Analyze results of completed elections.',
        link: '/Reviewer/results',
        color: 'bg-gradient-success'
      },
      {
        icon: 'bi-clock-history',
        title: 'Review History',
        description: 'Review your participation in past elections.',
        link: '/Reviewer/history',
        color: 'bg-gradient-warning'
      },
      {
        icon: 'bi-headset',
        title: 'Contact Support',
        description: 'Reach out for help or report issues.',
        link: '/Reviewer/support',
        color: 'bg-gradient-danger'
      },
      {
        icon: 'bi-download',
        title: 'Download Voter ID',
        description: 'Get your official digital voter ID card.',
        // link: voterId ? `/voter/${voterId}` : '/dashboard',
        link: voterId ? `/ReviewerId/` : '/dashboard',
        color: 'bg-gradient-warning'
      }
    ];
    setFeatures(featureList);
  }, [voterId]);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-6 text-dark">Your Review Dashboard</h2>
        <p className="text-secondary fs-5">Everything you need in one place — secure, reliable, and transparent.</p>
      </div>

      <div className="row g-4">
        {features.map((feature, idx) => (
          <div className="col-md-6 col-lg-4" key={idx}>
            <div className="card shadow border-0 h-100 rounded-4 hover-effect">
              <div className="card-body d-flex flex-column justify-content-between p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className={`icon-circle ${feature.color} text-white me-3`}>
                    <i className={`bi ${feature.icon} fs-4`}></i>
                  </div>
                  <h5 className="fw-semibold mb-0">{feature.title}</h5>
                </div>
                <p className="text-muted mb-4">{feature.description}</p>
                <div className="text-end">
                  <Link to={feature.link} className="btn btn-dark btn-sm px-4 rounded-pill">
                    Go to {feature.title}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-top">
  <div className="text-center mb-5">
    <h3 className="fw-bold">📢 Important Information</h3>
    <p className="text-muted mb-0">Stay informed and secure before you review. Please read the instructions carefully.</p>
  </div>

  <div className="row g-4">
    {/* Instructions */}
    <div className="col-lg-6">
      <div className="card h-100 shadow-sm border-0 rounded-4">
        <div className="card-body">
          <div className="mb-4">
            <h5 className="fw-bold text-primary d-flex align-items-center">
              📘 Instructions
            </h5>
            <p className="text-muted small mb-2">Make sure you follow these steps for a valid review:</p>
          </div>
          <ul className="list-unstyled text-muted small mb-0 ps-1">
            <li className="mb-2">✅ <strong>Update your profile</strong> before reviewing.</li>
            <li className="mb-2">🗳️ <strong>One review only</strong> per election is allowed.</li>
            <li className="mb-2">📄 <strong>Check your history</strong> after submission for confirmation.</li>
            <li className="mb-2">🔐 <strong>Don't share credentials</strong> with anyone for any reason.</li>
          </ul>
        </div>
      </div>
    </div>

    {/* Privacy Policy */}
    <div className="col-lg-6">
      <div className="card h-100 shadow-sm border-0 rounded-4">
        <div className="card-body">
          <div className="mb-4">
            <h5 className="fw-bold text-danger d-flex align-items-center">
              🔒 Privacy Policy
            </h5>
            <p className="text-muted small mb-2">Your information is safe with us:</p>
          </div>
          <ul className="list-unstyled text-muted small mb-0 ps-1">
            <li className="mb-2">🔐 <strong>Encrypted data</strong> stored securely in the system.</li>
            <li className="mb-2">❌ <strong>No sharing</strong> of personal info with third parties.</li>
            <li className="mb-2">🗳️ <strong>Reviews are anonymous</strong> and cannot be reversed.</li>
            <li className="mb-2">📁 <strong>For full policy,</strong> visit the Settings → Privacy page.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>


      <style>{`
        .icon-circle {
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 1.25rem;
        }

        .bg-gradient-primary {
          background: linear-gradient(135deg, #0062E6 0%, #33AEFF 100%);
        }

        .bg-gradient-success {
          background: linear-gradient(135deg, #00c851 0%, #007E33 100%);
        }

        .bg-gradient-warning {
          background: linear-gradient(135deg, #f9aa33 0%, #ff6f00 100%);
        }

        .bg-gradient-danger {
          background: linear-gradient(135deg, #dc3545 0%, #ff6b6b 100%);
        }

        .hover-effect {
          transition: all 0.3s ease;
        }

        .hover-effect:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
        }
      `}</style>
    </div>
  );
}
