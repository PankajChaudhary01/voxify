import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function CandidateDashboard() {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    const featureList = [
      {
        icon: 'bi-graph-up',
        title: 'View Results',
        description: 'Track the election results and performance statistics.',
        link: '/candidate/results',
        color: 'bg-gradient-success',
      },
      {
        icon: 'bi-megaphone-fill',
        title: 'Election Campaigns',
        description: 'Create and manage your campaign messages, promises, and media.',
        link: '/candidate/campaigns',
        color: 'bg-gradient-primary',
      },
      {
        icon: 'bi-info-circle-fill',
        title: 'Election Guidelines',
        description: 'Read the rules and guidelines for election participation.',
        link: '/candidate/guidelines',
        color: 'bg-gradient-danger',
      },
    ];

    setFeatures(featureList);
  }, []);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold display-6 text-dark">Candidate Dashboard</h2>
        <p className="text-secondary fs-5">Manage your participation, track results, and stay informed.</p>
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
