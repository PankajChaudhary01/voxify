import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

function CorporateVoting() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 50,
    });
  }, []);

  // Placeholder for a corporate/business-themed hero image
  const heroImageUrl = "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29ycG9yYXRlJTIwZ292ZXJuYW5jZXxlbnwwfHwwfHx8MA&auto=format&fit=crop&w=1400&q=80"; // Example: professional meeting or abstract tech

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          minHeight: '80vh',
          background: `linear-gradient(rgba(10, 30, 70, 0.75), rgba(0, 10, 40, 0.85)), url(${heroImageUrl}) no-repeat center center/cover`, // Deep blue corporate gradient
          position: 'relative',
        }}
      >
        <div className="container py-5">
          <p className="text-uppercase letter-spacing-2 mb-3" data-aos="fade-up" data-aos-delay="100"><small>Secure | Compliant | Efficient</small></p>
          <h1 className="display-3 fw-bold mb-4" data-aos="fade-up" data-aos-delay="200">
            Modernize Your Corporate Voting & Governance
          </h1>
          <p className="lead col-lg-8 mx-auto mb-5" data-aos="fade-up" data-aos-delay="300">
            Streamline shareholder meetings, board elections, and critical corporate decisions with our secure, compliant, and auditable online voting platform.
          </p>
          <div data-aos="fade-up" data-aos-delay="400">
            <a className="btn btn-primary btn-lg px-4 py-3 me-md-2" href="/features" role="button">
              Explore Platform Features <i className="bi bi-sliders ms-2"></i>
            </a>
            <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/contact" role="button">
              Request Consultation <i className="bi bi-headset ms-2"></i>
            </a>
          </div>
          <p className="mt-5 mb-0" data-aos="fade-up" data-aos-delay="500"><small>Trusted by leading organizations for critical governance processes.</small></p>
        </div>
      </div>

      <div id="features"> {/* Anchor point */}
        {/* Core Benefits Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Driving Excellence in Corporate Governance</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Our platform is engineered to meet the stringent demands of modern corporate environments.
              </p>
            </div>
            <div className="row gy-4 gx-lg-5">
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-shield-shaded display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Uncompromising Security & Compliance</h3>
                  <p className="text-muted small">
                    Adhere to regulatory requirements with end-to-end encryption, robust identity verification, and detailed, immutable audit trails.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-lightning-charge-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Streamlined Processes</h3>
                  <p className="text-muted small">
                    Simplify complex AGM/EGM logistics, proxy voting, and board elections. Reduce administrative overhead and improve efficiency.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="400">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-graph-up-arrow display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Enhanced Stakeholder Engagement</h3>
                  <p className="text-muted small">
                    Facilitate broader participation from shareholders and members with accessible online voting and transparent communication tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works (for Corporate Elections) Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Efficient Voting in 3 Key Phases</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Our platform supports every stage of your corporate election or polling process.
              </p>
            </div>
            <div className="row text-center gy-4">
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-input-cursor-text fs-1"></i> {/* More config/setup like */}
                  </div>
                  <h4 className="fw-semibold mb-2">1. Setup & Configuration</h4>
                  <p className="text-muted">Define meeting parameters, manage resolutions, distribute secure proxy materials, and configure voter eligibility with precision.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
                 <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-person-vcard-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">2. Secure Participation</h4>
                  <p className="text-muted">Invite shareholders or members with robust authentication (e.g., 2FA, SSO). Provide easy access to information and a clear voting interface.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-journal-check fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">3. Tabulation & Reporting</h4>
                  <p className="text-muted">Instant, accurate results upon poll closure. Generate comprehensive, auditable reports for compliance and record-keeping.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases / Solutions Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Solutions for Diverse Corporate Needs</h2>
               <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Tailored for critical voting and decision-making processes across your organization.
              </p>
            </div>
            <div className="row gy-4">
              {[
                { icon: "bi-buildings-fill", title: "AGMs & EGMs", delay: 100, text: "Facilitate fully virtual, hybrid, or in-person meetings with seamless online proxy voting." },
                { icon: "bi-people-fill", title: "Board Director Elections", delay: 200, text: "Ensure fair, transparent, and confidential election of board members." },
                { icon: "bi-diagram-3-fill", title: "Mergers & Acquisitions", delay: 300, text: "Securely conduct shareholder votes on critical M&A resolutions." },
                { icon: "bi-patch-check-fill", title: "Policy & Bylaw Approvals", delay: 400, text: "Streamline the approval process for new corporate policies or bylaw amendments." },
                 { icon: "bi-briefcase-fill", title: "ESOPs & Benefit Plans", delay: 500, text: "Manage voting related to employee stock ownership plans and other benefit schemes." },
                { icon: "bi-clipboard-data-fill", title: "Investor & Member Polls", delay: 600, text: "Gather sentiment and formal approvals from key stakeholders efficiently." },
              ].map((item, index) => (
                <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={item.delay}>
                  <div className="card h-100 border-0 text-center p-4 shadow-sm hover-lift-corporate"> {/* Custom hover class */}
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

        {/* Key Platform Highlights Section (Detailed Features) */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="row align-items-center gx-lg-5">
              <div className="col-lg-5 mb-4 mb-lg-0" data-aos="fade-right">
                <img
                  src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvcnBvcmF0ZSUyMHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60" // Replace with a dashboard/platform mockup
                  alt="Corporate Voting Platform Interface"
                  className="img-fluid rounded shadow-lg"
                />
              </div>
              <div className="col-lg-7" data-aos="fade-left" data-aos-delay="100">
                <h2 className="fw-bold display-6 mb-4">Enterprise-Grade Features</h2>
                <p className="text-muted mb-4">Built with the security, scalability, and sophistication required by corporate entities.</p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-key-fill text-success fs-4 me-3"></i> Advanced Authentication (2FA, SAML/SSO Integration)
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-file-earmark-lock2-fill text-success fs-4 me-3"></i> Secure Document Distribution & Management
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-ui-checks-grid text-success fs-4 me-3"></i> Customizable Ballots & Weighted Voting
                  </li>
                   <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-bounding-box text-success fs-4 me-3"></i> Quorum & Threshold Management
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-journal-richtext text-success fs-4 me-3"></i> Comprehensive Audit Trails & Verifiable Reporting
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-person-plus-fill text-success fs-4 me-3"></i> Role-Based Access Control & Permissions
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section (Corporate Context) */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Trusted by Industry Leaders</h2>
            </div>
            <div className="row gy-4">
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                    <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"The transition to their online voting platform for our AGM was seamless. We saw increased shareholder participation and significantly reduced administrative burden."</p>
                      <footer className="blockquote-footer">Jane Doe, <cite title="Source Title">Corporate Secretary, Globex Corporation</cite></footer>
                    </blockquote>
                  </div>
                </div>
              </div>
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                     <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"Security and compliance were our top priorities. This platform delivered on all fronts, providing us with the robust solution we needed for our board elections."</p>
                      <footer className="blockquote-footer">John Smith, <cite title="Source Title">CFO, Innovatech Ltd.</cite></footer>
                    </blockquote>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-5 bg-primary text-white">
          <div className="container text-center">
            <div className="col-lg-9 mx-auto">
              <h2 className="display-5 fw-bold mb-3" data-aos="fade-up">Elevate Your Corporate Governance Strategy</h2>
              <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">
                Discover how our tailored corporate voting solutions can enhance security, compliance, and efficiency for your organization.
              </p>
              <div data-aos="fade-up" data-aos-delay="200">
                <a className="btn btn-light btn-lg px-4 py-3 me-md-2" href="/contact" role="button">
                  Contact us <i className="bi bi-calendar-check ms-2"></i>
                </a>
                {/* <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/contact-sales" role="button">
                  Speak with an Expert <i className="bi bi-chat-right-text ms-2"></i>
                </a> */}
              </div>
            </div>
          </div>
        </section>
      </div> {/* End of features anchor wrapper */}
    </>
  );
}

export default CorporateVoting;