import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

function ClubVotingPlatform() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 50,
    });
  }, []);

  // Image depicting club activities, teamwork, or community engagement
  const heroImageUrl = "https://static.thegauntlet.ca/2018/09/OPS_ClubsWeek_JustinSchellenberg-8663-1160x773.jpg";

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          minHeight: '80vh',
          background: `linear-gradient(rgba(60, 80, 110, 0.75), rgba(40, 60, 90, 0.85)), url(${heroImageUrl}) no-repeat center center/cover`, // Friendly, inviting colors
          position: 'relative',
        }}
      >
        <div className="container py-5">
          <p className="text-uppercase letter-spacing-2 mb-3" data-aos="fade-up" data-aos-delay="100"><small>Simple | Engaging | Fair</small></p>
          <h1 className="display-3 fw-bold mb-4" data-aos="fade-up" data-aos-delay="200">
            Effortless Voting for Your Club
          </h1>
          <p className="lead col-lg-8 mx-auto mb-5" data-aos="fade-up" data-aos-delay="300">
            Easily run elections for officers, vote on motions, or poll your members. Our platform makes club decision-making quick, transparent, and fun!
          </p>
          <div data-aos="fade-up" data-aos-delay="400">
            <a className="btn btn-primary btn-lg px-4 py-3 me-md-2" href="/features" role="button">
              See How It Works <i className="bi bi-arrow-right-circle ms-2"></i>
            </a>
            <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/signup" role="button"> {/* Link to signup/trial */}
              Get Started Free <i className="bi bi-rocket-launch ms-2"></i>
            </a>
          </div>
          <p className="mt-5 mb-0" data-aos="fade-up" data-aos-delay="500"><small>Perfect for clubs of all shapes and sizes!</small></p>
        </div>
      </div>

      <div id="club-features"> {/* Anchor point */}
        {/* Why It's Great for Clubs Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Why Your Club Will Love It</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                We've designed our voting tool to be super simple and effective for club needs.
              </p>
            </div>
            <div className="row gy-4 gx-lg-5">
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-magic display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Amazingly Easy Setup</h3>
                  <p className="text-muted small">
                    Create your election or poll in minutes. No tech skills needed – just simple, clear steps to get voting!
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-people-heart display-4 text-primary"></i> {/* Changed Icon */}
                  </div>
                  <h3 className="h5 fw-bold">Boost Member Participation</h3>
                  <p className="text-muted small">
                    Members can vote easily from their phone or computer. Automated reminders ensure everyone gets a chance to have their say.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="400">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-check-circle-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Fair & Transparent Results</h3>
                  <p className="text-muted small">
                    Get instant, clear results once voting ends. Easily share outcomes with your members, fostering trust and clarity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple Voting Steps Section */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Get Voting in 3 Simple Steps</h2>
            </div>
            <div className="row text-center gy-4">
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-pencil-square fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">1. Create Your Poll/Election</h4>
                  <p className="text-muted">Add your positions, questions, nominees, or options. Customize settings like anonymous voting.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
                 <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-send-plus-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">2. Invite Your Members</h4>
                  <p className="text-muted">Share a simple link or send email invites to your club members. They can vote in just a few clicks!</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-pie-chart-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">3. See & Share Results</h4>
                  <p className="text-muted">As soon as voting closes, results are ready! View them instantly and share with your club.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Perfect for All Club Decisions Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Perfect for All Your Club's Decisions</h2>
            </div>
            <div className="row gy-4 justify-content-center">
              {[
                { icon: "bi-person-standing-dress", title: "Officer Elections", delay: 100, text: "President, Secretary, Treasurer – elect your leadership team with ease." }, // Changed Icon
                { icon: "bi-people", title: "Committee Selection", delay: 200, text: "Vote for members of special committees or event teams." },
                { icon: "bi-lightbulb-fill", title: "New Ideas & Motions", delay: 300, text: "Gauge member opinion on new proposals or important club decisions." },
                { icon: "bi-calendar-event-fill", title: "Event Polling", delay: 400, text: "Decide on best dates, times, or activities for club events and outings." },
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

        {/* Testimonials Section (From Club Members/Organizers) */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Hear From Happy Clubs!</h2>
            </div>
            <div className="row gy-4">
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="100">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                    <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"Our club elections used to be a headache. This platform made it so simple and we had our best turnout ever! Highly recommend."</p>
                      <footer className="blockquote-footer">Sarah M., <cite title="Source Title">Book Club President</cite></footer>
                    </blockquote>
                  </div>
                </div>
              </div>
              <div className="col-md-6" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-light shadow-sm">
                  <div className="card-body p-4 p-lg-5">
                     <blockquote className="blockquote mb-0">
                      <i className="bi bi-quote fs-2 text-primary"></i>
                      <p className="mb-3 mt-2 fst-italic">"Super easy to use, even for someone not tech-savvy. We quickly polled members for our next event location. Worked like a charm!"</p>
                      <footer className="blockquote-footer">David L., <cite title="Source Title">Hiking Club Organizer</cite></footer>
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
              <h2 className="display-5 fw-bold mb-3" data-aos="fade-up">Ready to Make Your Club Voting a Breeze?</h2>
              <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">
                Spend less time on admin and more time on what your club loves doing.
                Try our platform today and see how easy club decisions can be!
              </p>
              <div data-aos="fade-up" data-aos-delay="200">
                <a className="btn btn-light btn-lg px-4 py-3 me-md-2" href="/contact" role="button"> {/* Consistent CTA */}
                  Contact us <i className="bi bi-joystick ms-2"></i>
                </a>
                {/* <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/club-pricing" role="button">
                  See Plans & Pricing
                </a> */}
              </div>
            </div>
          </div>
        </section>
      </div> {/* End of club-features anchor wrapper */}
    </>
  );
}

export default ClubVotingPlatform;