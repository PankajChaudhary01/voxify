import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function HousingSocietyVoting() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 50 });
  }, []);

  const heroImage = "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1400&q=80";

  const features = [
    {
      icon: "bi-shield-lock text-danger",
      title: "Secure Voting",
      description: "Encrypted ballots and verified results ensure complete transparency.",
    },
    {
      icon: "bi-people-fill text-success",
      title: "Boost Participation",
      description: "Residents vote anytime, from any device. Easy and inclusive.",
    },
    {
      icon: "bi-clipboard-check text-warning",
      title: "Easy Election Setup",
      description: "Create ballots, notify members, and manage results effortlessly.",
    },
    {
      icon: "bi-megaphone text-info",
      title: "Automated Reminders",
      description: "Keep residents informed with automatic email and SMS alerts.",
    },
    {
      icon: "bi-bar-chart-line-fill text-primary",
      title: "Analytics Dashboard",
      description: "Real-time stats and charts for turnout and results.",
    },
    {
      icon: "bi-upload text-secondary",
      title: "Bulk Voter Upload",
      description: "Upload residents via Excel/CSV with easy templates.",
    },
  ];

  const steps = [
    {
      icon: "bi-pencil-square text-danger",
      title: "Setup Election",
      description: "Define candidates, positions, and voting rules in a few clicks.",
    },
    {
      icon: "bi-send text-warning",
      title: "Notify Residents",
      description: "Send secure links and reminders to voters.",
    },
    {
      icon: "bi-graph-up-arrow text-success",
      title: "Get Results",
      description: "Track turnout and view results instantly.",
    },
  ];

  const testimonials = [
    {
      name: "Mr. Sharma",
      role: "Society Chairman, Harmony Apartments",
      feedback: "Our committee elections were smoother than ever. Residents loved the experience.",
    },
    {
      name: "Mrs. Aisha Khan",
      role: "Resident, Greenview Cooperative",
      feedback: "It felt empowering to vote securely from home. Excellent user experience.",
    },
    {
      name: "Ravi Patel",
      role: "Treasurer, Sunrise Society",
      feedback: "Setup was super easy. Real-time results saved us hours!",
    },
  ];

  return (
    <>
      <header
        className="text-white text-center d-flex align-items-center"
        style={{
          minHeight: '85vh',
          background: `linear-gradient(rgba(0, 0, 50, 0.6), rgba(0, 0, 90, 0.7)), url(${heroImage}) center/cover no-repeat`,
        }}
      >
        <div className="container py-5">
          <h1 className="display-4 fw-bold mb-3" data-aos="fade-up">Empower Your Housing Society</h1>
          <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">
            Transform society elections with a secure, accessible, and digital-first platform.
          </p>
          <div data-aos="zoom-in" data-aos-delay="200">
            <a href="/features" className="btn btn-warning btn-lg me-2">Explore Features</a>
            {/* <a href="#contact" className="btn btn-outline-light btn-lg">Get a Demo</a> */}
          </div>
        </div>
      </header>

      <section className="py-5 bg-light" id="features">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" data-aos="fade-up">Key Benefits</h2>
            <p className="text-muted" data-aos="fade-up" data-aos-delay="100">Tailored for seamless housing society voting.</p>
          </div>
          <div className="row g-4">
            {features.map((item, index) => (
              <div className="col-md-4" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="card border-0 shadow-sm p-4 text-center h-100">
                  <i className={`bi ${item.icon} fs-1 mb-3`}></i>
                  <h5>{item.title}</h5>
                  <p className="text-muted small">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" data-aos="fade-up">How It Works</h2>
            <p className="text-muted" data-aos="fade-up" data-aos-delay="100">Conduct elections in three simple steps.</p>
          </div>
          <div className="row g-4 text-center">
            {steps.map((step, index) => (
              <div className="col-md-4" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="bg-white rounded shadow-sm p-4 h-100">
                  <i className={`bi ${step.icon} fs-1 mb-3`}></i>
                  <h5>{step.title}</h5>
                  <p className="text-muted small">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" data-aos="fade-up">What Residents Say</h2>
          </div>
          <div className="row g-4">
            {testimonials.map((t, i) => (
              <div className="col-md-4" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="card h-100 border-0 shadow-sm p-4">
                  <p className="fst-italic">"{t.feedback}"</p>
                  <h6 className="fw-bold mb-0 mt-3">{t.name}</h6>
                  <small className="text-muted">{t.role}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-primary text-white text-center" id="contact">
        <div className="container">
          <h2 className="fw-bold mb-3" data-aos="fade-up">Start Simplifying Your Elections Today</h2>
          <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">Join modern societies already enjoying digital governance.</p>
          <div data-aos="fade-up" data-aos-delay="200">
            <a className="btn btn-light btn-lg me-2" href="/contact">Contact us</a>
            {/* <a className="btn btn-outline-light btn-lg" href="/pricing">View Pricing</a> */}
          </div>
        </div>
      </section>
    </>
  );
}
