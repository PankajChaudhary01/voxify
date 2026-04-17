import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function AssociationElection() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 50 });
  }, []);

  const heroImageUrl = "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80";

  return (
    <>
      <div className="position-relative d-flex align-items-center text-white" style={{ minHeight: '85vh', background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.85)), url(${heroImageUrl}) center/cover no-repeat` }}>
        <div className="container text-center py-5">
          <h5 className="text-uppercase mb-3" data-aos="fade-down">Empowering Modern Elections</h5>
          <h1 className="display-4 fw-bold mb-4" data-aos="fade-up" data-aos-delay="100">Smarter Voting for Associations</h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: '750px' }} data-aos="fade-up" data-aos-delay="200">
            Upgrade to digital elections with intuitive dashboards, secure voting, and increased participation from anywhere.
          </p>
          <div data-aos="zoom-in" data-aos-delay="300">
            <a href="/features" className="btn btn-light btn-lg me-3">Explore Features</a>
            {/* <a href="/contact-us" className="btn btn-outline-light btn-lg">Get a Demo</a> */}
          </div>
        </div>
      </div>

      <section id="features" className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" data-aos="fade-up">What Sets Us Apart</h2>
            <p className="text-muted" data-aos="fade-up" data-aos-delay="100">Smart tools for secure and effective association elections</p>
          </div>
          <div className="row g-4">
            {[{
              icon: "bi-shield-lock-fill",
              title: "Secure by Design",
              text: "End-to-end encryption and audit logging keep every vote safe.",
              delay: 0
            }, {
              icon: "bi-phone",
              title: "Mobile Ready",
              text: "Members can vote anytime, anywhere — from any device.",
              delay: 100
            }, {
              icon: "bi-person-gear",
              title: "Admin Friendly",
              text: "Set up elections, add candidates, and track turnout in minutes.",
              delay: 200
            }, {
              icon: "bi-bar-chart",
              title: "Insightful Analytics",
              text: "Get real-time voting insights and visualize turnout easily.",
              delay: 300
            }, {
              icon: "bi-ui-checks",
              title: "Custom Ballots",
              text: "Design ballots to suit any association’s structure and needs.",
              delay: 400
            }, {
              icon: "bi-cloud-upload-fill",
              title: "Easy Voter Import",
              text: "Bulk import voter lists securely with simple templates.",
              delay: 500
            }].map((feature, index) => (
              <div className="col-md-4" data-aos="fade-up" data-aos-delay={feature.delay} key={index}>
                <div className="card border-0 shadow-sm h-100 text-center p-4">
                  <div className="mb-3">
                    <i className={`bi ${feature.icon} ${["text-primary", "text-success", "text-danger", "text-warning", "text-info", "text-secondary"][index % 6]} fs-1`}></i>
                  </div>
                  <h5>{feature.title}</h5>
                  <p className="text-muted small">{feature.text}</p>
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
            <p className="text-muted" data-aos="fade-up" data-aos-delay="100">Launch your election in three quick steps</p>
          </div>
          <div className="row g-4 text-center">
            {[{
              icon: "bi-tools",
              title: "Setup",
              text: "Define rules, add voters & candidates.",
              delay: 0
            }, {
              icon: "bi-cursor-fill",
              title: "Vote",
              text: "Secure access via email or portal.",
              delay: 100
            }, {
              icon: "bi-bar-chart-line-fill",
              title: "Results",
              text: "Instant results and downloadable reports.",
              delay: 200
            }].map((step, index) => (
              <div className="col-md-4" data-aos="zoom-in" data-aos-delay={step.delay} key={index}>
                <div className="bg-white p-4 rounded-4 shadow-sm h-100">
                  <div className="mb-3">
                    <i className={`bi ${step.icon} ${["text-success", "text-warning", "text-info"][index % 3]} fs-1`}></i>
                  </div>
                  <h5 className="fw-bold mb-2">{step.title}</h5>
                  <p className="text-muted small">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" data-aos="fade-up">Who Can Use This?</h2>
            <p className="text-muted" data-aos="fade-up" data-aos-delay="100">Designed for a wide range of associations and communities</p>
          </div>
          <div className="row g-4">
            {[{
              icon: "bi-house-door-fill",
              title: "Housing Societies",
              text: "Manage committee and maintenance votes smoothly.",
              delay: 0
            }, {
              icon: "bi-award-fill",
              title: "Professional Guilds",
              text: "Conduct fair and easy board member elections.",
              delay: 100
            }, {
              icon: "bi-people-fill",
              title: "Cultural Clubs",
              text: "Involve every member and boost participation.",
              delay: 200
            }, {
              icon: "bi-building",
              title: "Cooperative Societies",
              text: "Make decisions faster with transparent online voting.",
              delay: 300
            }].map((org, index) => (
              <div className="col-md-3" data-aos="fade-up" data-aos-delay={org.delay} key={index}>
                <div className="card h-100 border-0 shadow-sm text-center p-4">
                  <div className="mb-3">
                    <i className={`bi ${org.icon} ${["text-info", "text-danger", "text-success", "text-warning"][index % 4]} fs-1`}></i>
                  </div>
                  <h5>{org.title}</h5>
                  <p className="text-muted small">{org.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" data-aos="fade-up">Member Testimonials</h2>
            <p className="text-muted" data-aos="fade-up" data-aos-delay="100">What our users say about us</p>
          </div>
          <div className="row g-4">
            {[{
              name: "Alex R.",
              feedback: "The system is seamless. We saw higher turnout than ever before!",
              title: "Secretary, Greenview Society",
              delay: 0
            }, {
              name: "Mina D.",
              feedback: "Very user-friendly, even for our less tech-savvy members.",
              title: "President, Women Leaders Guild",
              delay: 100
            }, {
              name: "Rahul S.",
              feedback: "Easy setup and great support. We ran elections in a few hours!",
              title: "Treasurer, Urban Voice Co-op",
              delay: 200
            }].map((testimonial, index) => (
              <div className="col-md-4" data-aos="fade-up" data-aos-delay={testimonial.delay} key={index}>
                <div className="card p-4 h-100 shadow-sm border-0">
                  <p className="fst-italic mb-2">"{testimonial.feedback}"</p>
                  <h6 className="fw-bold mb-0">{testimonial.name}</h6>
                  <small className="text-muted">{testimonial.title}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="display-6 fw-bold mb-3" data-aos="fade-up">Simplify Your Elections Today</h2>
          <p className="mb-4 lead" data-aos="fade-up" data-aos-delay="100">Start modernizing your association’s elections with a platform designed for results.</p>
          <a href="/contact" className="btn btn-light btn-lg me-2">Contact us</a>
          {/* <a href="/pricing" className="btn btn-outline-light btn-lg">View Pricing</a> */}
        </div>
      </section>
    </>
  );
}

export default AssociationElection;
