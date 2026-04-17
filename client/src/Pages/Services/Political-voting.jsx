import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function PoliticalVotingPlatform() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 70 });
  }, []);

  const heroImageUrl =
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxhbmRtYXJrfGVufDB8fDB8fHww&auto=format&fit=crop&w=1400&q=80";

  const useCaseImages = [
    "https://bsmedia.business-standard.com/_media/bs/img/article/2021-09/15/full/1631700030-5623.jpg",
    "https://www.oxfordscholastica.com/wp-content/uploads/2023/07/cambridge-college.jpg",
    "https://assets-news.housing.com/news/wp-content/uploads/2022/12/25064839/Guntur-Municipal-Corporation-compressed.jpg",
    "https://www.latestlaws.com/media/2020/01/1579781601.jpg",
  ];

  return (
    <>
      {/* HERO SECTION */}
      <div className="hero-section text-center text-white d-flex align-items-center justify-content-center"
        style={{
          minHeight: '85vh',
          background: `linear-gradient(rgba(0,0,40,0.7), rgba(0,0,60,0.85)), url(${heroImageUrl}) center/cover no-repeat`
        }}>
        <div className="container py-5">
          <h1 className="display-2 fw-bold mb-3" data-aos="zoom-in">Secure, Transparent & Inclusive Elections</h1>
          <p className="lead col-lg-8 mx-auto mb-4" data-aos="fade-up" data-aos-delay="100">
            Harness advanced digital infrastructure for national, regional, and local elections that build trust and empower democracy.
          </p>
          <div data-aos="fade-up" data-aos-delay="200">
            <a href="/features" className="btn btn-warning btn-lg me-3">Explore Platform</a>
            {/* <a href="/contact" className="btn btn-outline-light btn-lg">Get a Demo</a> */}
          </div>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <section id="features" className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3" data-aos="fade-up">Key Features</h2>
            <p className="text-muted col-lg-8 mx-auto" data-aos="fade-up" data-aos-delay="100">
              Built for electoral bodies, trusted by democratic institutions worldwide.
            </p>
          </div>
          <div className="row g-4">
            {[
              { icon: "bi-shield-lock-fill", title: "Military-Grade Security", color: "text-danger", text: "Protect votes with end-to-end encryption and blockchain verification.", delay: 0 },
              { icon: "bi-people-fill", title: "Inclusive Access", color: "text-success", text: "Support multilingual interfaces and accessibility-compliant UI.", delay: 100 },
              { icon: "bi-bar-chart-line-fill", title: "Live Analytics", color: "text-primary", text: "Track turnout and voter behavior securely in real-time.", delay: 200 },
              { icon: "bi-ui-checks", title: "Customizable Ballots", color: "text-warning", text: "Configure ballots to suit referendums, party elections, or multi-seat races.", delay: 300 },
              { icon: "bi-lock-fill", title: "Anonymity Guarantee", color: "text-secondary", text: "Voter identities remain confidential with advanced cryptographic design.", delay: 400 },
              { icon: "bi-hdd-fill", title: "Secure Data Hosting", color: "text-info", text: "Elections hosted on resilient, ISO-certified infrastructure.", delay: 500 }
            ].map((f, i) => (
              <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={f.delay} key={i}>
                <div className="card border-0 shadow-sm h-100 text-center p-4">
                  <div className="mb-3"><i className={`bi ${f.icon} ${f.color} fs-1`}></i></div>
                  <h5>{f.title}</h5>
                  <p className="text-muted small">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold" data-aos="fade-up">How Our Platform Works</h2>
            <p className="text-muted col-lg-8 mx-auto" data-aos="fade-up" data-aos-delay="100">
              Streamline your electoral process with clarity and speed.
            </p>
          </div>
          <div className="row g-4 text-center">
            {[
              { icon: "bi-gear-fill", title: "Configure Elections", color: "text-info", desc: "Define roles, rules, eligibility, and key deadlines.", delay: 0 },
              { icon: "bi-phone", title: "Voter Access", color: "text-danger", desc: "Enable web or mobile voting with verified credentials.", delay: 100 },
              { icon: "bi-graph-up-arrow", title: "Result Generation", color: "text-success", desc: "Automatic tallying and exportable result dashboards.", delay: 200 },
              { icon: "bi-journal-check", title: "Audit Logs", color: "text-warning", desc: "Track every vote without revealing voter identity.", delay: 300 }
            ].map((step, i) => (
              <div className="col-md-3" data-aos="zoom-in" data-aos-delay={step.delay} key={i}>
                <div className="bg-light rounded-4 p-4 shadow-sm">
                  <i className={`bi ${step.icon} ${step.color} fs-1 mb-3`}></i>
                  <h5>{step.title}</h5>
                  <p className="text-muted small">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold" data-aos="fade-up">Global Use Cases</h2>
            <p className="text-muted col-lg-8 mx-auto" data-aos="fade-up" data-aos-delay="100">
              Deployed in various environments for civic, national, and organizational voting.
            </p>
          </div>
          <div className="row g-4">
            {["National Elections", "University Voting", "Municipal Polls", "Trade Union Elections"].map((use, index) => (
              <div className="col-md-6 col-lg-3" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="card h-100 border-0 shadow-sm text-center">
                  <img src={useCaseImages[index]} alt={use} className="card-img-top" style={{ height: "180px", objectFit: "cover" }} />
                  <div className="card-body">
                    <h6>{use}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold" data-aos="fade-up">What Leaders Are Saying</h2>
          </div>
          <div className="row g-4">
            {[
              {
                name: "Chief Electoral Officer",
                quote: "The platform transformed our voting process. It’s fast, secure, and built immense voter confidence.",
                image: "https://randomuser.me/api/portraits/men/45.jpg"
              },
              {
                name: "Civic Tech Consultant",
                quote: "Seamless integration and robust performance during high-load national elections.",
                image: "https://randomuser.me/api/portraits/women/55.jpg"
              }
            ].map((t, i) => (
              <div className="col-md-6" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="card h-100 border-0 shadow-sm p-4">
                  <div className="d-flex align-items-center mb-3">
                    <img src={t.image} className="rounded-circle me-3" alt={t.name} width="60" />
                    <h6 className="mb-0">{t.name}</h6>
                  </div>
                  <blockquote className="blockquote mb-0">
                    <p className="fst-italic text-muted">"{t.quote}"</p>
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="display-6 fw-bold mb-3" data-aos="fade-up">Build Trust Through Technology</h2>
          <p className="lead col-lg-8 mx-auto mb-4" data-aos="fade-up" data-aos-delay="100">
            Join national and local governments already empowering citizens with secure e-voting.
          </p>
          <a href="/contact" className="btn btn-light btn-lg">
            Contact us 
          </a>
        </div>
      </section>
    </>
  );
}

export default PoliticalVotingPlatform;
