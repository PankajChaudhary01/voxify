import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

function ShareholderVotingPlatform() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 50,
    });
  }, []);

  // Image depicting modern corporate governance, finance, or a secure digital interaction
  const heroImageUrl = "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29ycG9yYXRlJTIwZ292ZXJuYW5jZXxlbnwwfHwwfHx8MA&auto=format&fit=crop&w=1400&q=80";

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          minHeight: '80vh',
          background: `linear-gradient(rgba(0, 60, 110, 0.8), rgba(0, 30, 70, 0.9)), url(${heroImageUrl}) no-repeat center center/cover`, // Corporate blue tones
          position: 'relative',
        }}
      >
        <div className="container py-5">
          <p className="text-uppercase letter-spacing-2 mb-3" data-aos="fade-up" data-aos-delay="100"><small>Secure | Compliant | Efficient</small></p>
          <h1 className="display-3 fw-bold mb-4" data-aos="fade-up" data-aos-delay="200">
            Modernize Your Shareholder Voting
          </h1>
          <p className="lead col-lg-8 mx-auto mb-5" data-aos="fade-up" data-aos-delay="300">
            Streamline AGMs, manage proxy voting securely, and enhance shareholder engagement with our comprehensive digital voting platform.
          </p>
          <div data-aos="fade-up" data-aos-delay="400">
            <a className="btn btn-primary btn-lg px-4 py-3 me-md-2" href="/features" role="button">
              Explore Platform Advantages <i className="bi bi-arrow-right-circle ms-2"></i>
            </a>
            
          </div>
          <p className="mt-5 mb-0" data-aos="fade-up" data-aos-delay="500"><small>Trusted by public & private companies for critical governance.</small></p>
        </div>
      </div>

      <div id="platform-advantages"> {/* Anchor point */}
        {/* Why Our Platform Excels Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Why Our Platform Excels for Corporate Governance</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Engineered to meet the specific needs of modern corporations and their shareholders.
              </p>
            </div>
            <div className="row gy-4 gx-lg-5">
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-shield-check display-4 text-danger"></i>
                  </div>
                  <h3 className="h5 fw-bold">Robust Security & Compliance</h3>
                  <p className="text-muted small">
                    Bank-grade security, data encryption, secure shareholder authentication, and auditable records to meet regulatory requirements.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-people-fill display-4 text-warning"></i>
                  </div>
                  <h3 className="h5 fw-bold">Enhanced Shareholder Engagement</h3>
                  <p className="text-muted small">
                    Intuitive interfaces for easy online voting and proxy submission, accessible from anywhere, increasing participation rates.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="400">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-graph-up-arrow display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Streamlined AGM & Voting Management</h3>
                  <p className="text-muted small">
                    Efficiently manage meeting setups, agenda items, candidate nominations, proxy assignments, and get instant, accurate vote tabulation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Efficient Voting Process Section (How it Works) */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">An Efficient Shareholder Voting Process</h2>
            </div>
            <div className="row text-center gy-4">
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-calendar2-plus-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">1. Meeting Setup & Material Distribution</h4>
                  <p className="text-muted">Configure AGM/EGM details, define resolutions, manage candidates, and securely distribute meeting notices & proxy materials.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
                 <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-check2-square fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">2. Secure Voting & Proxy Management</h4>
                  <p className="text-muted">Shareholders vote conveniently online or assign proxies through a secure portal. Supports pre-meeting and live voting options.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-clipboard-data-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">3. Instant Tabulation & Reporting</h4>
                  <p className="text-muted">Access accurate, real-time vote counts and generate comprehensive, auditable reports for regulatory compliance and record-keeping.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Platform Capabilities Section */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center gx-lg-5">
              <div className="col-lg-5 mb-4 mb-lg-0" data-aos="fade-right">
                <img
                  src="https://www.strategysoftware.com/_next/image?url=https%3A%2F%2Fimages.contentstack.io%2Fv3%2Fassets%2Fbltb564490bc5201f31%2Fblt510b91ea6837b2c2%2F66aa2e7cbb95127215023b93%2Fknowledge-graphs-charts.webp&w=3840&q=100"
                  alt="Shareholder Voting Dashboard"
                  className="img-fluid rounded shadow-lg"
                />
              </div>
              <div className="col-lg-7" data-aos="fade-left" data-aos-delay="100">
                <h2 className="fw-bold display-6 mb-4">Powering Modern Corporate Actions</h2>
                <p className="text-muted mb-4">Our platform provides a robust suite of features designed for seamless and secure shareholder decision-making.</p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2">
                      <i className="bi bi-file-earmark-ruled-fill text-success fs-4 me-3"></i> Flexible Meeting & Agenda Setup
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2">
                      <i className="bi bi-person-badge-fill text-success fs-4 me-3"></i> Secure Shareholder Authentication & Verification
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2">
                      <i className="bi bi-diagram-2-fill text-success fs-4 me-3"></i> Advanced Proxy Voting Mechanisms & Designation
                  </li>
                   <li className="list-group-item d-flex align-items-center border-0 px-0 py-2">
                      <i className="bi bi-bar-chart-line text-success fs-4 me-3"></i> Real-Time Vote Monitoring & Turnout Analytics
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2">
                      <i className="bi bi-journal-bookmark-fill text-success fs-4 me-3"></i> Comprehensive Audit Logs & Compliance Reporting
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2">
                      <i className="bi bi-envelope-paper-fill text-success fs-4 me-3"></i> Integrated Secure Document Distribution
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Tailored For Corporate Needs Section (Who Benefits) */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Tailored for Diverse Corporate Needs</h2>
            </div>
            <div className="row gy-4 justify-content-center">
              {[
                { icon: "bi-building-check", title: "Publicly Traded Companies", delay: 100, text: "For AGMs, EGMs, director elections, M&A votes, and other regulatory requirements." },
                { icon: "bi-briefcase-fill", title: "Private Companies & Partnerships", delay: 200, text: "Facilitate key shareholder decisions, bylaw amendments, and investor consent efficiently." },
                { icon: "bi-bar-chart-steps", title: "Investment & Mutual Funds", delay: 300, text: "Streamline proxy voting for portfolio companies and manage stewardship responsibilities." },
                { icon: "bi-journal-richtext", title: "Company Secretariats & Legal", delay: 400, text: "Ensure compliance, maintain accurate records, and simplify complex voting processes." },
              ].map((item, index) => (
                <div className="col-lg-3 col-md-6" key={index} data-aos="fade-up" data-aos-delay={item.delay}>
                  <div className="card h-100 border-0 text-center p-4 shadow-sm hover-shadow-lg">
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

        {/* Testimonials Section (Could be from Company Secretaries, CFOs etc.) */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Trusted by Corporate Leaders</h2>
            </div>
            <div className="row gy-4">
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                    <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"Managing our AGM with this platform was a game-changer. We saw increased shareholder participation and significant time savings for our team."</p>
                      <footer className="blockquote-footer">Jane Doe, <cite title="Source Title">Company Secretary, Innovate Corp</cite></footer>
                    </blockquote>
                  </div>
                </div>
              </div>
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                     <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"The security and auditability features gave us complete peace of mind. Our shareholders found the online voting process incredibly straightforward."</p>
                      <footer className="blockquote-footer">John Smith, <cite title="Source Title">CFO, Global Solutions Ltd.</cite></footer>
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
            <div className="col-lg-8 mx-auto">
              <h2 className="display-5 fw-bold mb-3" data-aos="fade-up">Ready to Transform Your Shareholder Engagement?</h2>
              <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">
                Discover how our platform can enhance your corporate governance practices, ensure compliance, and streamline your shareholder meetings.
              </p>
              <div data-aos="fade-up" data-aos-delay="200">
                <a className="btn btn-light btn-lg px-4 py-3 me-md-2" href="/contact" role="button"> {/* Consistent CTA */}
                  Contact us 
                </a>
                {/* <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/corporate-pricing" role="button">
                  View Pricing Options
                </a> */}
              </div>
            </div>
          </div>
        </section>
      </div> {/* End of platform-advantages anchor wrapper */}
    </>
  );
}

export default ShareholderVotingPlatform;