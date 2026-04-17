// Light-themed redesigned About page using React and Bootstrap 5
import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

function About() {
  return (
    <div className="about-light">
      <header className="bg-white text-dark text-center py-5 border-bottom">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">About Voxify</h1>
          <p className="lead mb-3 text-secondary">Empowering Voices, Simplifying Decisions</p>
          <p className="fs-5 text-muted">Secure, accessible, and modern online voting solutions for everyone.</p>
        </div>
      </header>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img src="https://platform.keesingtechnologies.com/wp-content/uploads/2020/02/shutterstock_1510448354.jpg" alt="Team" className="img-fluid rounded-4 shadow-sm" />
            </div>
            <div className="col-lg-6">
              <h2 className="text-dark fw-bold mb-3">Who We Are</h2>
              <p className="fs-5 text-secondary">Voxify is built by technologists and advocates passionate about democratic engagement and digital transformation.</p>
              <p className="text-muted">We simplify voting through transparency, security, and convenience. Our platform bridges accessibility gaps and promotes fairness in every election.</p>
              <p className="text-muted">Founded in 2020, Voxify has served organizations across industries including education, corporate, non-profits, and residential societies. With a relentless commitment to innovation, we continuously refine our platform to meet evolving needs.</p>
              <p className="text-muted">Our team combines deep expertise in cybersecurity, user experience design, and civic technology to ensure that every feature we build serves a real-world purpose—making decisions easier and more trusted.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-white border-top">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Vision & Mission</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 border-light shadow-sm">
                <div className="card-body">
                  <i className="bi bi-eye-fill display-6 text-primary mb-3"></i>
                  <h5 className="fw-semibold">Our Vision</h5>
                  <p className="text-muted">To become a global standard for trustworthy, inclusive online voting experiences.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100 border-light shadow-sm">
                <div className="card-body">
                  <i className="bi bi-bullseye display-6 text-success mb-3"></i>
                  <h5 className="fw-semibold">Our Mission</h5>
                  <p className="text-muted">To deliver seamless, secure digital elections tailored for organizations of all sizes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">What We Offer</h2>
          <p className="text-muted mb-4">Whether you're a local housing society, a national non-profit, or a global enterprise, Voxify provides the tools you need to manage voting processes with confidence and simplicity.</p>
          <div className="row g-4">
            {[
              ['bi-people-fill', 'Association Elections'],
              ['bi-house-door-fill', 'Society Management'],
              ['bi-briefcase-fill', 'Corporate Voting'],
              ['bi-mortarboard-fill', 'Education Polls'],
              ['bi-trophy-fill', 'Award Contests'],
              ['bi-bar-chart-line-fill', 'Feedback Systems'],
              ['bi-shield-lock-fill', 'Secure Ballots'],
              ['bi-gear-fill', 'Custom Integrations']
            ].map(([icon, label], idx) => (
              <div className="col-md-6 col-lg-3" key={idx}>
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <i className={`${icon} text-primary fs-3 mb-2`}></i>
                    <h6 className="fw-semibold">{label}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-white border-top">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Why Choose Us</h2>
          <div className="row g-4">
            {[
              ['bi-shield-check', 'Top Security'],
              ['bi-laptop', 'Simple Interface'],
              ['bi-eye', 'Transparent'],
              ['bi-tools', 'Custom Options'],
              ['bi-person-check', 'Greater Turnout'],
              ['bi-headset', 'Real Support']
            ].map(([icon, label], idx) => (
              <div className="col-md-4" key={idx}>
                <div className="card border-light shadow-sm h-100 text-center">
                  <div className="card-body">
                    <i className={`${icon} fs-2 text-info mb-2`}></i>
                    <h6 className="fw-semibold">{label}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light border-top text-center">
        <div className="container">
          <h2 className="fw-bold mb-4">Take the Next Step</h2>
          <p className="lead text-muted mb-4">Join the future of voting with Voxify — fast, fair, and foolproof.</p>
          <a href="/signup" className="btn btn-primary btn-lg me-2">Register now</a>
          <a href="/contact" className="btn btn-outline-secondary btn-lg"> Talk to Our Team</a>
        </div>
      </section>
    </div>
  );
}

export default About;
