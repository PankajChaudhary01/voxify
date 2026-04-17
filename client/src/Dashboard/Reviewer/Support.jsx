import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Support() {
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

    const { name, email, message } = formData;

    if (!name || !email || !message) {
      setFormStatus("Please fill in all required fields.");
      setTimeout(() => setFormStatus(""), 4000);
      return;
    }

    try {
      const response = await fetch("https://voxify-ia09.onrender.com/api/reviewers/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (result.success) {
        setFormStatus("Your request has been submitted successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormStatus("Failed to send message. Try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setFormStatus("An error occurred. Please try again later.");
    }

    setTimeout(() => setFormStatus(""), 4000);
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-5">
              <h2 className="text-center mb-4 text-primary">
                <i className="bi bi-headset me-2"></i>Contact Support
              </h2>
              <p className="text-center text-muted mb-5">
                Have questions or need help? Fill out the form below and our support team will get back to you.
              </p>
              {formStatus && (
                <div className={`mt-4 alert ${formStatus.includes("success") ? "alert-success" : "alert-danger"}`}>
                  {formStatus}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject of your query"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your issue..."
                    required
                  ></textarea>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">
                    <i className="bi bi-send me-2"></i>Submit Request
                  </button>
                </div>


              </form>

              <div className="mt-4 text-center text-muted">
                Or email us directly at{" "}
                <a href="mailto:voxify001@gmail.com">voxify001@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
