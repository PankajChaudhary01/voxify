import React from 'react';
import { FaUserCheck, FaCalendarAlt, FaBook, FaBullhorn, FaBan } from 'react-icons/fa';

export default function ElectionGuidelines() {
  return (
    <div className="container py-5">

      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">📜 Election Guidelines</h2>
        <p className="text-muted fs-5">
          Please read and follow all instructions carefully before applying
        </p>
      </div>

      {/* Card Wrapper */}
      <div className="card shadow-lg border-0 rounded-4">
        <div className="card-body p-4">

          <div className="row g-4">

            {/* Guideline 1 */}
            <div className="col-md-6">
              <div className="d-flex align-items-start">
                <FaUserCheck className="text-success fs-4 me-3 mt-1" />
                <div>
                  <h6 className="fw-bold mb-1">Age Requirement</h6>
                  <p className="text-muted mb-0">
                    You must be 18 years or older to apply as a candidate.
                  </p>
                </div>
              </div>
            </div>

            {/* Guideline 2 */}
            <div className="col-md-6">
              <div className="d-flex align-items-start">
                <FaCalendarAlt className="text-info fs-4 me-3 mt-1" />
                <div>
                  <h6 className="fw-bold mb-1">Application Deadline</h6>
                  <p className="text-muted mb-0">
                    All applications must be submitted before the deadline.
                  </p>
                </div>
              </div>
            </div>

            {/* Guideline 3 */}
            <div className="col-md-6">
              <div className="d-flex align-items-start">
                <FaBook className="text-primary fs-4 me-3 mt-1" />
                <div>
                  <h6 className="fw-bold mb-1">Code of Conduct</h6>
                  <p className="text-muted mb-0">
                    Candidates must strictly follow the election code of conduct.
                  </p>
                </div>
              </div>
            </div>

            {/* Guideline 4 */}
            <div className="col-md-6">
              <div className="d-flex align-items-start">
                <FaBullhorn className="text-warning fs-4 me-3 mt-1" />
                <div>
                  <h6 className="fw-bold mb-1">Result Timeline</h6>
                  <p className="text-muted mb-0">
                    Results will be announced within 24 hours after election closing.
                  </p>
                </div>
              </div>
            </div>

            {/* Guideline 5 */}
            <div className="col-md-12">
              <div className="d-flex align-items-start">
                <FaBan className="text-danger fs-4 me-3 mt-1" />
                <div>
                  <h6 className="fw-bold mb-1">Fair Campaigning</h6>
                  <p className="text-muted mb-0">
                    Any unethical campaigning practices can lead to immediate disqualification.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}