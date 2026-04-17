import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles

function StudentVoting() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 50,
    });
  }, []);

  // Placeholder for a student-centric hero image
  const heroImageUrl = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8c3R1ZGVudHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=1400&q=80"; // Example: students in a campus setting

  return (
    <>
      {/* Hero Section */}
      <div
        className="hero-section d-flex align-items-center text-center text-white"
        style={{
          minHeight: '80vh',
          background: `linear-gradient(rgba(25, 118, 210, 0.7), rgba(13, 71, 161, 0.85)), url(${heroImageUrl}) no-repeat center center/cover`, // Blue-ish gradient
          position: 'relative',
        }}
      >
        <div className="container py-5">
          <p className="text-uppercase letter-spacing-2 mb-3" data-aos="fade-up" data-aos-delay="100"><small>Fair | Easy | Engaging</small></p>
          <h1 className="display-3 fw-bold mb-4" data-aos="fade-up" data-aos-delay="200">
            Shape Your School: Online Student Elections
          </h1>
          <p className="lead col-lg-8 mx-auto mb-5" data-aos="fade-up" data-aos-delay="300">
            Make your voice heard! Participate in secure, simple, and accessible online elections for your student government, clubs, and class representatives.
          </p>
          <div data-aos="fade-up" data-aos-delay="400">
            <a className="btn btn-light btn-lg px-4 py-3 me-md-2" href="/features" role="button">
              See How It Works <i className="bi bi-arrow-down-circle ms-2"></i>
            </a>
            <a className="btn btn-outline-light btn-lg px-4 py-3 mt-3 mt-md-0" href="/signup" role="button"> {/* Link to info for organizers */}
              Organize an Election <i className="bi bi-megaphone ms-2"></i>
            </a>
          </div>
          <p className="mt-5 mb-0" data-aos="fade-up" data-aos-delay="500"><small>Empowering student voices across campuses.</small></p>
        </div>
      </div>

      <div id="how-it-works"> {/* Anchor point */}
        {/* Benefits Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Why Vote Online?</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Experience a modern, convenient, and fair way to elect your student leaders.
              </p>
            </div>
            <div className="row gy-4 gx-lg-5">
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-shield-lock-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Secure & Confidential</h3>
                  <p className="text-muted small">
                    Your vote is private and protected. Advanced security ensures fair and trustworthy results.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-phone-fill display-4 text-primary"></i> {/* Or bi-laptop */}
                  </div>
                  <h3 className="h5 fw-bold">Vote Anywhere, Anytime</h3>
                  <p className="text-muted small">
                    Cast your ballot from your phone, tablet, or computer. No more long lines or missed opportunities.
                  </p>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="400">
                <div className="card h-100 border-0 shadow-sm p-4 text-center">
                  <div className="mb-3">
                    <i className="bi bi-check-circle-fill display-4 text-primary"></i>
                  </div>
                  <h3 className="h5 fw-bold">Easy & Accessible</h3>
                  <p className="text-muted small">
                    A simple, intuitive voting process designed for all students. Get clear information on candidates and cast your vote in minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section (Simplified for student voters) */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">Casting Your Vote is Easy</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Follow these simple steps to make your voice count.
              </p>
            </div>
            <div className="row text-center gy-4">
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-box-arrow-in-right fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">1. Log In Securely</h4>
                  <p className="text-muted">Use your student credentials to access the voting portal. (Link usually provided by your school).</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="300">
                 <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-person-check-fill fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">2. Review Candidates</h4>
                  <p className="text-muted">Learn about the candidates, their platforms, and what they stand for. Make an informed choice.</p>
                </div>
              </div>
              <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
                <div className="p-4">
                  <div className="icon-circle bg-primary text-white mx-auto mb-4 d-flex align-items-center justify-content-center" style={{width: '80px', height: '80px', borderRadius: '50%'}}>
                    <i className="bi bi-check2-square fs-1"></i>
                  </div>
                  <h4 className="fw-semibold mb-2">3. Cast Your Ballot</h4>
                  <p className="text-muted">Select your preferred candidates and submit your vote. It's that simple!</p>
                </div>
              </div>
            </div>
             <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="500">
                <p className="text-muted">Election results will be announced by your school/organization after the voting period ends.</p>
            </div>
          </div>
        </section>

        {/* Who Uses This (Student Groups) Section */}
        <section className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold display-6" data-aos="fade-up">For All Student Elections</h2>
              <p className="lead text-muted col-lg-7 mx-auto" data-aos="fade-up" data-aos-delay="100">
                Perfect for various student leadership and representation roles.
              </p>
            </div>
            <div className="row gy-4">
              {[
                { icon: "bi-person-workspace", title: "Student Council / Government", delay: 100, text: "Elect your presidents, VPs, treasurers, and senators fairly." },
                { icon: "bi-people-fill", title: "Class Representatives", delay: 200, text: "Choose who will represent your grade level or academic department." },
                { icon: "bi-journals", title: "Club & Society Officers", delay: 300, text: "Manage leadership elections for academic, sports, and special interest clubs." },
                { icon: "bi-calendar-event-fill", title: "Event & Committee Leads", delay: 400, text: "Vote for leaders to organize proms, fundraisers, and other school events." },
              ].map((item, index) => (
                <div className="col-lg-3 col-md-6" key={index} data-aos="fade-up" data-aos-delay={item.delay}>
                  <div className="card h-100 border-0 text-center p-4 shadow-sm hover-lift"> {/* Added hover-lift (custom class or use bootstrap default) */}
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

         {/* Info for Organizers (Callout Section) */}
        <section className="py-5 bg-primary-subtle text-emphasis-primary">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-8" data-aos="fade-right">
                <h2 className="fw-bold display-6 mb-3">Want to Organize an Election?</h2>
                <p className="lead mb-4">
                  If you're a teacher, administrator, or student leader looking to set up an online election for your school or group, we provide a powerful and easy-to-use platform.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end text-center" data-aos="fade-left" data-aos-delay="100">
                <a className="btn btn-primary btn-lg px-4 py-3" href="/contact" role="button"> {/* Or /contact-us */}
                  Contact us <i className="bi bi-arrow-right-short"></i>
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* (Optional: Could add a simple FAQ or Contact Section if needed) */}
        {/* <section className="py-5"> ... FAQ ... </section> */}

        {/* Final Call to Action (if directly a voting portal or more general info) */}
        <section className="py-5 bg-primary text-white">
          <div className="container text-center">
            <div className="col-lg-8 mx-auto">
              <h2 className="display-5 fw-bold mb-3" data-aos="fade-up">Ready to Make Your Voice Heard?</h2>
              <p className="lead mb-4" data-aos="fade-up" data-aos-delay="100">
                Check if your school's election is live, or encourage your student leadership to adopt modern, secure online voting!
              </p>
              {/* Example: Button could link to a 'Current Elections' page or back to the school's main portal */}
              {/* <div data-aos="fade-up" data-aos-delay="200">
                <a className="btn btn-light btn-lg px-4 py-3" href="/current-elections" role="button">
                  Find Your Election <i className="bi bi-search ms-2"></i>
                </a>
              </div> */}
               <p className="mt-4" data-aos="fade-up" data-aos-delay="300"><small>Your Participation Matters!</small></p>
            </div>
          </div>
        </section>
      </div> {/* End of how-it-works anchor wrapper */}
    </>
  );
}

export default StudentVoting;