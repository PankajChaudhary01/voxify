import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus("Please fill in all required fields.");
      setTimeout(() => setFormStatus(""), 4000);
      return;
    }

    try {
      const response = await fetch("https://voxify-ia09.onrender.com/api/votes/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus("Your message has been sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormStatus("Failed to send message. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setFormStatus("Error sending message. Try again later.");
    }

    setTimeout(() => setFormStatus(""), 4000);
  };

  return (
    <div className="container-fluid bg-light py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-primary">Let’s Talk!</h1>
        <p className="text-muted fs-5">
          Reach out to our support team — we’re here to help you anytime, anywhere.
        </p>
      </div>

      <div className="row justify-content-center px-3">
        <div className="col-lg-5">
          <div className="bg-white p-4 rounded-4 shadow">
            <h4 className="mb-4 text-primary fw-semibold">Contact Details</h4>
            <p className="text-muted">We’re a digital-first team, so you can always reach us online.</p>
            <ul className="list-unstyled fs-6">
              <li className="mb-3 d-flex">
                <i className="bi bi-envelope-fill text-success fs-4 me-3"></i>
                <div>
                  <strong>Email:</strong>
                  <br /> voxify001@gmail.com
                </div>
              </li>
              <li className="mb-3 d-flex">
                <i className="bi bi-chat-dots-fill text-info fs-4 me-3"></i>
                <div>
                  <strong>Live Chat:</strong>
                  <br /> Available on platform weekdays, 9am–6pm
                </div>
              </li>
              <li className="d-flex">
                <i className="bi bi-clock-fill text-warning fs-4 me-3"></i>
                <div>
                  <strong>Support Hours:</strong>
                  <br /> Monday to Friday — 9:00 AM to 6:00 PM IST
                </div>
              </li>
            </ul>
            <div className="mt-4">
              <p className="mb-2">Follow us:</p>
              <a href="#" className="btn btn-outline-primary rounded-circle me-2">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="btn btn-outline-info rounded-circle me-2">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="btn btn-outline-dark rounded-circle">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="bg-white p-5 rounded-4 shadow">
            <h4 className="fw-semibold text-center mb-4">Send Us a Message</h4>
            {formStatus && (
                  <div className={`col-12 mt-3 alert ${formStatus.includes('successfully') ? 'alert-success' : 'alert-danger'}`}>
                    {formStatus}
                  </div>
                )}
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="col-12 text-center">
                  <button type="submit" className="btn btn-primary px-4 py-2 rounded-pill fw-bold">
                    Send Message <i className="bi bi-send ms-2"></i>
                  </button>
                </div>
                
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
