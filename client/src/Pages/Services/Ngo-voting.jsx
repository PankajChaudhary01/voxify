import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

function NgoVoting() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 50,
    });
  }, []);

  // Placeholder for an NGO/community-themed hero image
  const heroImageUrl = "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29tbXVuaXR5JTIwc2VydmljZXxlbnwwfHwwfHx8MA&auto=format&fit=crop&w=1400&q=80"; // Example: community work, diverse group

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          minHeight: '80vh',
          background: `linear-gradient(rgba(0, 105, 92, 0.7), rgba(0, 69, 61, 0.85)), url(${heroImageUrl}) no-repeat center center/cover`, // Greenish, trustworthy gradient
          position: 'relative',
        }}
      >
        <div className="container py-5">
          <p className="text-uppercase letter-spacing-2 mb-3" data-aos="fade-up" data-aos-delay="100"><small>Transparent | Inclusive | Mission-Focused</small></p>
          <h1 className="display-3 fw-bold mb-4" data-aos="fade-up" data-aos-delay="200">
            Empower Your NGO with Fair & Accessible Voting
          </h1>
          <p className="lead col-lg-8 mx-auto mb-5" data-aos="fade-up" data-aos-delay="300">
            Strengthen your organization's governance. Conduct board elections, bylaw amendments, and member polls with a secure, transparent, and easy-to-use online platform.
          </p>
          <div data-aos="fade-up" data-aos-delay="400">
            <a className="btn btn-light btn-lg px-4 py-3 me-md-2" href="/features" role="button">
              Learn How We Help NGOs <i className="bi bi-heart-pulse ms-2"></i>
            </a>
            <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/contact" role="button">
              Contact us <i className="bi bi-camera-video ms-2"></i>
            </a>
          </div>
          <p className="mt-5 mb-0" data-aos="fade-up" data-aos-delay="500"><small>Dedicated to supporting the vital work of non-profits worldwide.</small></p>
        </div>
      </div>

      <div id="how-we-help"> {/* Anchor point */}
        {/* Core Benefits for NGOs Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Empowering Your Mission Through Fair Elections</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                We understand the unique challenges and goals of non-profit organizations.
              </p>
            </div>
            <div className="row gy-4 gx-lg-5">
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-eye-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Enhance Transparency & Trust</h3>
                  <p className="text-muted small">
                    Ensure every vote is counted accurately and processes are clear, building confidence among members and stakeholders.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-people-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Boost Member Engagement</h3>
                  <p className="text-muted small">
                    Make it easy for members to participate from anywhere, increasing turnout and fostering a stronger sense of community.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="400">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-piggy-bank-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Save Time & Resources</h3>
                  <p className="text-muted small">
                    Reduce the administrative burden of manual elections, freeing up valuable time and funds for your core mission.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works (for NGOs) Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Simple Steps to a Successful NGO Election</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Our intuitive platform makes managing your elections straightforward.
              </p>
            </div>
            <div className="row text-center gy-4">
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-ui-checks fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">1. Set Up Your Election</h4>
                  <p className="text-muted">Easily define your election rules, add candidates or proposals, and manage your voter/member lists.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
                 <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-send-arrow-up-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">2. Invite & Vote Securely</h4>
                  <p className="text-muted">Notify your members and provide simple, secure access to vote online from any device.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-bar-chart-line-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">3. Review & Share Results</h4>
                  <p className="text-muted">Access instant, verifiable results. Easily generate reports to share with your board and members.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases / Who Benefits Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Supporting Diverse Non-Profit Needs</h2>
               <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Ideal for a wide range of decision-making processes within NGOs and community organizations.
              </p>
            </div>
            <div className="row gy-4">
              {[
                { icon: "bi-person-badge-fill", title: "Board of Director Elections", delay: 100, text: "Fairly elect leadership to guide your organization's strategic direction." },
                { icon: "bi-collection-fill", title: "Membership Voting", delay: 200, text: "Engage your entire membership base in key decisions and elections." },
                { icon: "bi-file-earmark-text-fill", title: "Bylaw & Policy Amendments", delay: 300, text: "Efficiently update your governing documents with member consensus." },
                { icon: "bi-diagram-2-fill", title: "Chapter & Committee Elections", delay: 400, text: "Manage voting for regional branches, working groups, or specific committees." },
                { icon: "bi-cash-coin", title: "Grant Allocations (Member Choice)", delay: 500, text: "Involve members in deciding how certain funds or grants are distributed." },
                { icon: "bi-megaphone-fill", title: "Advocacy & Policy Polls", delay: 600, text: "Gauge member sentiment on important issues and advocacy directions." },
              ].map((item, index) => (
                <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={item.delay}>
                  <div className="card h-100 border-0 text-center p-4 shadow-sm hover-lift-ngo"> {/* Custom hover class for NGO */}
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

        {/* Features Tailored for NGOs Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="row align-items-center gx-lg-5">
              <div className="col-lg-5 mb-4 mb-lg-0" data-aos="fade-right">
                <img
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG5nbyUyMG1lZXRpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=600&q=60" // Replace with a relevant platform image
                  alt="NGO Voting Platform Interface"
                  className="img-fluid rounded shadow-lg"
                />
              </div>
              <div className="col-lg-7" data-aos="fade-left" data-aos-delay="100">
                <h2 className="fw-bold display-6 mb-4">Features Designed for Non-Profits</h2>
                <p className="text-muted mb-4">Our platform is built to be accessible, secure, and supportive of your unique organizational needs.</p>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-shield-check text-success fs-4 me-3"></i> Secure & Anonymous Voting Options
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-person-lines-fill text-success fs-4 me-3"></i> Easy Member List Management
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-palette-fill text-success fs-4 me-3"></i> Customizable Ballots & Communications
                  </li>
                   <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-universal-access text-success fs-4 me-3"></i> Accessible from Any Device
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-file-earmark-medical-fill text-success fs-4 me-3"></i> Clear Audit Trails & Reporting
                  </li>
                  <li className="list-group-item d-flex align-items-center border-0 px-0 py-2 bg-transparent">
                      <i className="bi bi-patch-question-fill text-success fs-4 me-3"></i> Dedicated Support & NGO Pricing Options
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section (NGO Context) */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Voices from the Field</h2>
            </div>
            <div className="row gy-4">
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                    <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"Using this platform for our board elections significantly increased member participation and saved us countless hours of admin work. It's incredibly user-friendly."</p>
                      <footer className="blockquote-footer">Aisha Khan, <cite title="Source Title">Executive Director, Community Empowerment Initiative</cite></footer>
                    </blockquote>
                  </div>
                </div>
              </div>
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                     <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"The transparency and security of the voting process were paramount for us. This solution met all our needs and the support team was fantastic."</p>
                      <footer className="blockquote-footer">Carlos Gomez, <cite title="Source Title">Board Chair, Global Relief Partners</cite></footer>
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
              <h2 className="display-5 fw-bold mb-3" data-aos="fade-up">Strengthen Your Organization with Democratic Processes</h2>
              <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">
                Learn how our affordable and reliable online voting solutions can help your non-profit thrive and fulfill its mission more effectively.
              </p>
              <div data-aos="fade-up" data-aos-delay="200">
                <a className="btn btn-light btn-lg px-4 py-3 me-md-2" href="/signup" role="button">
                  Register now <i className="bi bi-play-circle-fill ms-2"></i>
                </a>
                {/* <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/pricing-ngo" role="button">
                  Explore NGO Pricing <i className="bi bi-tags-fill ms-2"></i>
                </a> */}
              </div>
            </div>
          </div>
        </section>
      </div> {/* End of how-we-help anchor wrapper */}
    </>
  );
}

export default NgoVoting;