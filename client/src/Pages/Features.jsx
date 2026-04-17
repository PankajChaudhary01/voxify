import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Features() {
  const features = [
    {
      icon: "bi-shield-lock-fill",
      title: "End-to-End Encryption",
      desc: "All votes are encrypted at every stage, ensuring maximum privacy and tamper-proof elections.",
      color: "text-primary"
    },
    {
      icon: "bi-speedometer2",
      title: "Instant Results",
      desc: "Votes are counted in real-time with visual dashboards for complete transparency.",
      color: "text-danger"
    },
    {
      icon: "bi-phone",
      title: "Cross-Device Support",
      desc: "Voters can access elections on mobile, desktop, or tablet — no app install needed.",
      color: "text-success"
    },
    {
      icon: "bi-gear-fill",
      title: "Fully Customizable",
      desc: "Set branding, roles, voting logic and more — perfect for any organization’s needs.",
      color: "text-warning"
    },
    {
      icon: "bi-bell-fill",
      title: "Smart Notifications",
      desc: "Keep voters informed with automatic email and SMS reminders before and after voting.",
      color: "text-info"
    },
    {
      icon: "bi-person-badge",
      title: "Multi-Role Access",
      desc: "Separate logins for voters, candidates, admins & committees — each with tailored controls.",
      color: "text-secondary"
    },
    {
      icon: "bi-clipboard-data",
      title: "Detailed Analytics",
      desc: "Download voter data and insights in CSV/PDF — complete control over your results.",
      color: "text-danger"
    },
    {
      icon: "bi-shield-check",
      title: "Anti-Fraud Checks",
      desc: "Prevent duplicate votes, fake IDs, or unauthorized logins using layered verification.",
      color: "text-success"
    }
  ];

  const useCases = [
    "University & Student Union Elections",
    "Housing Society & RWA Voting",
    "Company Shareholder Voting",
    "NGO & Club Committee Elections",
    "Political Party Primaries",
    "Corporate Board Voting"
  ];

  const testimonials = [
    {
      name: "Sunita Mishra – RWA President",
      feedback:
        "Voxify made our residential elections hassle-free and fully digital. Even senior citizens found it easy!"
    },
    {
      name: "Rajeev Anand – Tech Startup CEO",
      feedback:
        "Running board-level decisions via Voxify saved time, reduced disputes, and brought clarity to our governance."
    }
  ];

  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5">Modern Voting, Made Simple</h1>
        <p className="fs-5 text-muted">
          Voxify powers elections for societies, startups, and large institutions — secure, scalable, and simple.
        </p>
        <a href="/signup" className="btn btn-primary btn-lg mt-3 px-4">
          <i className="bi bi-chat-dots-fill me-2"></i> Register now
        </a>
      </div>

      {/* Features Grid */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Powerful Features for Every Vote</h2>
        <p className="text-muted">Everything you need to run trusted and transparent elections.</p>
      </div>
      <div className="row g-4">
        {features.map((f, i) => (
          <div className="col-md-6 col-lg-3" key={i}>
            <div className="card border-0 shadow-sm h-100 text-center p-3">
              <div className="card-body">
                <i className={`bi ${f.icon} fs-1 mb-3 ${f.color}`}></i>
                <h5 className="fw-semibold">{f.title}</h5>
                <p className="text-muted">{f.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* How it Works */}
      <hr className="my-5" />
      <div className="text-center mb-5">
        <h2 className="fw-bold">How Voxify Works</h2>
        <p className="text-muted fs-5">Launch secure elections in just 3 easy steps.</p>
      </div>
      <div className="row text-center g-5">
        <div className="col-md-4">
          <i className="bi bi-pencil-square display-3 text-primary"></i>
          <h5 className="mt-3 fw-semibold">Create Election</h5>
          <p className="text-muted">Set up title, timeline, candidates, and rules in minutes.</p>
        </div>
        <div className="col-md-4">
          <i className="bi bi-person-check display-3 text-success"></i>
          <h5 className="mt-3 fw-semibold">Add Voters</h5>
          <p className="text-muted">Import voter lists or send secure OTP invitations.</p>
        </div>
        <div className="col-md-4">
          <i className="bi bi-rocket-takeoff display-3 text-danger"></i>
          <h5 className="mt-3 fw-semibold">Go Live & Monitor</h5>
          <p className="text-muted">Launch voting, track turnout, and download verified results.</p>
        </div>
      </div>

      {/* Use Cases */}
      <hr className="my-5" />
      <div className="text-center mb-5">
        <h2 className="fw-bold">Who Uses Voxify?</h2>
        <p className="text-muted fs-5">From classrooms to boardrooms, Voxify adapts to any organization.</p>
        <div className="row justify-content-center">
          {useCases.map((use, idx) => (
            <div key={idx} className="col-md-4 mb-2 fs-5">
              <i className="bi bi-check-circle-fill text-primary me-2"></i> {use}
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <hr className="my-5" />
      <div className="text-center mb-5">
        <h2 className="fw-bold">What Our Users Say</h2>
      </div>
      <div className="row">
        {testimonials.map((t, i) => (
          <div className="col-md-6 mb-4" key={i}>
            <div className="card p-4 shadow-sm border-0 h-100 rounded-4">
              <blockquote className="blockquote mb-0">
                <p className="fs-5">“{t.feedback}”</p>
                <footer className="blockquote-footer mt-2">{t.name}</footer>
              </blockquote>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-5">
        <h4 className="mb-3">Launch secure, scalable elections with Voxify</h4>
        <a href="/signup" className="btn btn-success btn-lg px-4">
          <i className="bi bi-check-circle me-2"></i> Start now
        </a>
      </div>
    </div>
  );
}
