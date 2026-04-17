import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

function GovernmentElections() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 50,
    });
  }, []);

  // Placeholder for a highly secure, neutral, government-tech themed hero image
  const heroImageUrl = "https://media.istockphoto.com/id/1312831462/photo/vande-mataram-memorial-park-bhujodi-kutch.jpg?s=612x612&w=0&k=20&c=U8aUKo7Kx6J19DEAX4M6WkPb_21Y-HVeeY5ViJ7k9u0="; // Example: Abstract secure data or network

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          minHeight: '80vh',
          background: `linear-gradient(rgba(0, 40, 85, 0.8), rgba(0, 20, 60, 0.9)), url(${heroImageUrl}) no-repeat center center/cover`, // Deep, authoritative blue gradient
          position: 'relative',
        }}
      >
        <div className="container py-5">
          <p className="text-uppercase letter-spacing-2 mb-3" data-aos="fade-up" data-aos-delay="100"><small>Integrity | Security | Accessibility | Modernization</small></p>
          <h1 className="display-3 fw-bold mb-4" data-aos="fade-up" data-aos-delay="200">
            Securing the Future of Democratic Elections
          </h1>
          <p className="lead col-lg-9 mx-auto mb-5" data-aos="fade-up" data-aos-delay="300">
            Advanced, auditable, and secure election technology solutions for national, regional, and local governments, designed to uphold the highest standards of democratic integrity.
          </p>
          <div data-aos="fade-up" data-aos-delay="400">
            <a className="btn btn-primary btn-lg px-4 py-3 me-md-2" href="/features" role="button">
              Explore Our Solutions <i className="bi bi-shield-check ms-2"></i>
            </a>
            <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/contact" role="button">
              Consult an Expert <i className="bi bi-person-rolodex ms-2"></i>
            </a>
          </div>
          <p className="mt-5 mb-0" data-aos="fade-up" data-aos-delay="500"><small>Partnering with governments to build trust and ensure fair electoral processes.</small></p>
        </div>
      </div>

      <div id="core-principles"> {/* Anchor point */}
        {/* Core Principles Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Upholding Democratic Integrity</h2>
              <p className="lead text-muted col-lg-8 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Our solutions are built upon foundational principles essential for trustworthy public elections.
              </p>
            </div>
            <div className="row gy-4 gx-lg-5">
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-shield-lock-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Uncompromising Security</h3>
                  <p className="text-muted small">
                    Multi-layered security, end-to-end encryption, and robust protocols to protect against threats and ensure vote integrity.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-universal-access-circle display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Accessibility & Inclusivity</h3>
                  <p className="text-muted small">
                    Designed to meet international accessibility standards (e.g., WCAG), ensuring all eligible voters can participate.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="400">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-journal-check display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Transparency & Auditability</h3>
                  <p className="text-muted small">
                    Comprehensive, verifiable audit trails for every stage of the election, supporting independent verification and public trust.
                  </p>
                </div>
              </div>
               <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="500">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-sliders display-4 text-primary"></i> {/* Changed icon */}
                  </div>
                  <h3 className="h5 fw-bold">Regulatory Compliance</h3>
                  <p className="text-muted small">
                    Flexible and configurable to adhere to specific national and regional electoral laws and data sovereignty requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modernizing Elections Process Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Transforming the Electoral Lifecycle</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                End-to-end solutions to modernize and secure every phase of public elections.
              </p>
            </div>
            <div className="row text-center gy-4">
              <div className="col-md-3" data-aos="fade-up" data-aos-delay="200">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-person-bounding-box fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">1. Secure Voter Registration</h4>
                  <p className="text-muted">Robust systems for voter list management, verification, and secure updates in compliance with privacy laws.</p>
                </div>
              </div>
              <div className="col-md-3" data-aos="fade-up" data-aos-delay="300">
                 <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-card-checklist fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">2. Ballot Configuration</h4>
                  <p className="text-muted">Flexible ballot design, multi-language support, and secure distribution mechanisms, adaptable to complex electoral systems.</p>
                </div>
              </div>
              <div className="col-md-3" data-aos="fade-up" data-aos-delay="400">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-shield-check fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">3. Secure Voting & Authentication</h4>
                  <p className="text-muted">Secure polling place solutions, remote e-voting options (where legislated), with strong voter authentication protocols.</p>
                </div>
              </div>
               <div className="col-md-3" data-aos="fade-up" data-aos-delay="500">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-file-earmark-ruled-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">4. Auditable Tabulation & Results</h4>
                  <p className="text-muted">Transparent and verifiable vote counting, real-time monitoring (for officials), and secure results certification and reporting.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Serve / Applications Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Solutions for All Levels of Government</h2>
               <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Supporting diverse electoral needs from national referendums to local council elections.
              </p>
            </div>
            <div className="row gy-4">
              {[
                { icon: "bi-flag-fill", title: "National & Parliamentary Elections", delay: 100, text: "Scalable solutions for high-stakes, large-scale general elections." },
                { icon: "bi-map-fill", title: "State, Provincial & Regional Elections", delay: 200, text: "Tailored systems for sub-national electoral body requirements." },
                { icon: "bi-buildings", title: "Municipal & Local Government Elections", delay: 300, text: "Efficient and cost-effective platforms for community-level voting." },
                { icon: "bi-patch-question-fill", title: "Referendums & Plebiscites", delay: 400, text: "Secure and clear mechanisms for direct democratic decision-making." },
                { icon: "bi-calendar2-check-fill", title: "Special Elections & By-Elections", delay: 500, text: "Rapid deployment capabilities for unscheduled electoral events." },
                { icon: "bi-diagram-3", title: "Electoral Body Modernization", delay: 600, text: "Consultancy and technology partnerships for digital transformation." },
              ].map((item, index) => (
                <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={item.delay}>
                  <div className="card h-100 border-0 text-center p-4 shadow-sm hover-lift-government"> {/* Custom hover class */}
                    <div className="mb-3">
                      <i className={`bi ${item.icon} display-4 text-primary`}></i>
                    </div>
                    <h5 className="fw-semibold">{item.title}</h5>
                    <p className="text-muted small">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Platform Capabilities Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="row align-items-center gx-lg-5">
              <div className="col-lg-5 mb-4 mb-lg-0" data-aos="fade-right">
                <img
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z292ZXJubWVudCUyMHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60" // Highly secure-looking, abstract tech image
                  alt="Secure Government Election Platform"
                  className="img-fluid rounded shadow-lg"
                />
              </div>
              <div className="col-lg-7" data-aos="fade-left" data-aos-delay="100">
                <h2 className="fw-bold display-6 mb-4">Government-Grade Election Technology</h2>
                <p className="text-muted mb-4">Our platform integrates advanced security and robust features designed for the unique demands of public elections.</p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-fingerprint text-success fs-4 me-3"></i> Advanced Cryptography & Tamper-Proof Systems
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-server text-success fs-4 me-3"></i> Resilient & Scalable Infrastructure (Cloud or On-Premise)
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-intersect text-success fs-4 me-3"></i> Independent Third-Party Security Audits & Certifications
                  </li>
                   <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-book-half text-success fs-4 me-3"></i> Comprehensive Electoral Law Adherence & Configuration
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-person-video3 text-success fs-4 me-3"></i> Secure API for Electoral Body System Integration
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-people text-success fs-4 me-3"></i> Extensive Training & Support for Electoral Officials
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Trust & Commitment Section (No Testimonials unless they are *very* carefully vetted and anonymized/generalized) */}
        <section className="py-5">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="fw-bold display-6" data-aos="fade-up">Our Commitment to Electoral Excellence</h2>
                    <p className="lead text-muted col-lg-8 mx-auto" data-aos="fade-up" data-aos-delay="100">
                        We are dedicated to partnering with electoral management bodies to enhance the security, transparency, and efficiency of democratic processes globally. Our commitment includes adherence to international best practices and continuous investment in security research.
                    </p>
                </div>
                <div className="row text-center gy-4">
                     <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                        <div className="p-3">
                            <i className="bi bi-patch-check-fill display-3 text-primary mb-3"></i>
                            <h5 className="fw-semibold">Certified Solutions</h5>
                            <p className="text-muted small">Adherence to recognized international security and quality standards for election technology.</p>
                        </div>
                    </div>
                    <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
                         <div className="p-3">
                            <i className="bi bi-globe2 display-3 text-primary mb-3"></i>
                            <h5 className="fw-semibold">Global Expertise</h5>
                            <p className="text-muted small">Experience supporting diverse electoral frameworks and regulatory environments worldwide.</p>
                        </div>
                    </div>
                    <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
                         <div className="p-3">
                            <i className="bi bi-shield-fill-exclamation display-3 text-primary mb-3"></i>
                            <h5 className="fw-semibold">Continuous Security Enhancement</h5>
                            <p className="text-muted small">Ongoing research, development, and independent testing to counter emerging threats.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-5 bg-primary text-white">
          <div className="container text-center">
            <div className="col-lg-9 mx-auto">
              <h2 className="display-5 fw-bold mb-3" data-aos="fade-up">Partner for Modern, Secure & Trustworthy Elections</h2>
              <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">
                Contact our public sector specialists to discuss how our tailored election technology solutions can meet your government's specific requirements and uphold democratic principles.
              </p>
              <div data-aos="fade-up" data-aos-delay="200">
                <a className="btn btn-light btn-lg px-4 py-3 me-md-2" href="/signup" role="button">
                  Register now <i className="bi bi-file-earmark-bar-graph ms-2"></i>
                </a>
                <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/contact" role="button">
                  Contact Public Sector Team <i className="bi bi-telephone-forward ms-2"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div> {/* End of core-principles anchor wrapper */}
    </>
  );
}

export default GovernmentElections;