import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
  return (
    <footer className="bg-light text-dark pt-5 pb-4 mt-5 border-top">
      <div className="container">
        <div className="row">

          {/* Voxify Info */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase fw-bold mb-3">Voxify</h5>
            <p className="text-muted">
              Voxify provides secure, customizable online voting solutions for organizations of all sizes. Fast, fair, and accessible elections start here.
            </p>
            <div>
              <a href="https://facebook.com" className="text-dark me-3"><i className="bi bi-facebook fs-5"></i></a>
              <a href="https://twitter.com" className="text-dark me-3"><i className="bi bi-twitter fs-5"></i></a>
              <a href="https://linkedin.com" className="text-dark me-3"><i className="bi bi-linkedin fs-5"></i></a>
              <a href="mailto:info@voxify.com" className="text-dark"><i className="bi bi-envelope fs-5"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-decoration-none text-dark">Home</a></li>
              <li><a href="/features" className="text-decoration-none text-dark">Features</a></li>
              <li><a href="/about" className="text-decoration-none text-dark">About</a></li>
              <li><a href="/contact" className="text-decoration-none text-dark">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-3">Legal</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-decoration-none text-dark">Terms of Use</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Privacy Policy</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Security</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="mb-1"><i className="bi bi-geo-alt-fill me-2"></i>Jodhpur, Rajasthan, India</p>
            <p className="mb-1"><i className="bi bi-envelope-fill me-2"></i>voxify001@gmail.com</p>
          </div>

        </div>

        {/* Bottom line */}
        <div className="text-center mt-4 pt-3 small text-muted border-top">
          © {new Date().getFullYear()} Voxify. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
