import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

const features = [
  {
    icon: 'bi-calendar2-plus',
    title: 'Create New Election',
    link: '/election-committee/create-election',
    description: 'Plan and schedule an upcoming election with full details.',
    color: '#0d6efd'
  },
  {
    icon: 'bi-person-plus-fill',
    title: 'Add Candidates',
    link: '/election-committee/add-candidates',
    description: 'Register candidates for participation in elections.',
    color: '#198754'
  },
  {
    icon: 'bi-person-lines-fill',
    title: 'Manage Candidates',
    link: '/election-committee/manage-candidates',
    description: 'Review, approve, or reject candidate applications.',
    color: '#0dcaf0'
  },
  {
    icon: 'bi-person-plus',
    title: 'Add Reviewers',
    link: '/election-committee/add-reviewers',
    description: 'Register authorized reviewers to submit candidate evaluations.',
    color: '#ffc107'
  },
  {
    icon: 'bi-people-fill',
    title: 'Manage Reviewers',
    link: '/election-committee/reviewers',
    description: 'View, edit, approve, or deactivate reviewer accounts.',
    color: '#6c757d'
  },
  {
    icon: 'bi-table',
    title: 'Show Elections',
    link: '/election-committee/show-elections',
    description: 'Track upcoming and past elections in the system.',
    color: '#dc3545'
  },
  {
    icon: 'bi-chat-square-text',
    title: 'Manage Reviews',
    link: '/election-committee/reviews',
    description: 'Monitor submitted reviews and AI-generated scores.',
    color: '#20c997'
  }, {
    icon: 'bi-bar-chart-line',
    title: 'AI Results & Analytics',
    link: '/election-committee/elections',
    description: 'View candidate rankings based on AI evaluation scores.',
    color: '#6610f2'
  }
  // {
  //   icon: 'bi-bar-chart-line-fill',
  //   title: 'View Reports',
  //   link: '/election-committee/reports',
  //   description: 'Visualize statistics and participation reports.',
  //   color: '#343a40'
  // }
];

export default function ElectionCommitteeDashboard() {
  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-4">🗳️ Election Committee Dashboard</h1>
        <p className="text-muted fs-5">
          A complete control panel to manage elections, candidates, results, and reviewers seamlessly.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="row g-4">
        {features.map((feature, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div
              className="card h-100 border-0 shadow-lg position-relative overflow-hidden rounded-4"
              style={{
                transition: 'all 0.3s ease',
                backgroundColor: '#ffffff',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
              }}
            >
              <div className="card-body d-flex flex-column align-items-center text-center px-4">
                <div
                  className="icon-circle mb-3"
                  style={{
                    backgroundColor: feature.color + '20',
                    borderRadius: '50%',
                    width: '70px',
                    height: '70px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <i className={`bi ${feature.icon}`} style={{ color: feature.color, fontSize: '32px' }}></i>
                </div>
                <h5 className="fw-bold mb-2">{feature.title}</h5>
                <p className="text-muted small mb-3">{feature.description}</p>
                <Link
                  to={feature.link}
                  className="btn btn-outline-dark btn-sm mt-auto"
                  style={{
                    borderColor: feature.color,
                    color: feature.color,
                    fontWeight: '500'
                  }}
                >
                  Go to {feature.title}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🔎 Help & Information Section */}
      <div className="mt-5 pt-5 border-top">
        <div className="text-center mb-5">
          <h3 className="fw-bold">💡 Help & Information</h3>
          <p className="text-muted">Everything you need to know to manage your elections smoothly.</p>
        </div>

        <div className="row g-4">
          {/* 📘 Instructions */}
          <div className="col-md-6">
            <div className="card h-100 border-0 shadow rounded-4 p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex justify-content-center align-items-center me-3" style={{ width: '40px', height: '40px' }}>
                  📘
                </div>
                <h5 className="fw-bold mb-0">Instructions</h5>
              </div>
              <ol className="text-muted small ps-3 mb-0">
                <li>Create an election before adding candidates.</li>
                <li>Ensure candidate applications are reviewed and approved.</li>
                <li>Reviewers must be registered before the election starts.</li>
                <li>Use the Reports tab to monitor participation rates.</li>
                <li>Each card above leads to that management area directly.</li>
              </ol>
            </div>
          </div>

          {/* 🔒 Privacy Policy */}
          <div className="col-md-6">
            <div className="card h-100 border-0 shadow rounded-4 p-4">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-flex justify-content-center align-items-center me-3" style={{ width: '40px', height: '40px' }}>
                  🔒
                </div>
                <h5 className="fw-bold mb-0">Privacy Policy</h5>
              </div>
              <p className="text-muted small mb-0">
                We are committed to protecting your data. All reviwers and candidate details are securely stored and
                used only for official election purposes. No data is shared externally. System access is
                role-based and monitored. For concerns, contact the Election Committee Head.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
