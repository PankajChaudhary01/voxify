import React, { useEffect, useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CSVLink } from 'react-csv';

export default function ManageReviewers() {

  const [reviewers, setReviewers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);

  const itemsPerPage = 5;

  const storedUser = localStorage.getItem('loggedInUser');
  const parsedUser = JSON.parse(storedUser);
  const electionCommitteeId = parsedUser.id;

  // 🔹 Fetch reviewers
  const fetchReviewers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://voxify-ia09.onrender.com/api/reviewers?committeeId=${electionCommitteeId}`
      );
      setReviewers(res.data);
    } catch {
      setError('Failed to fetch reviewers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviewers();
  }, []);

  // 🔹 Update status
  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id); // 🔥 start loading for this button

      await axios.patch(
        `https://voxify-ia09.onrender.com/api/reviewers/${id}`,
        { status }
      );

      // ✅ Update UI without full reload
      setReviewers(prev =>
        prev.map(r =>
          r._id === id ? { ...r, status } : r
        )
      );

    } catch {
      alert('Failed to update status');
    } finally {
      setUpdatingId(null); // 🔥 stop loading
    }
  };

  // 🔹 Delete reviewer
  const deleteReviewer = async (id) => {
    if (!window.confirm('Delete this reviewer?')) return;

    try {
      await axios.delete(
        `https://voxify-ia09.onrender.com/api/reviewers/${id}`
      );
      fetchReviewers();
    } catch {
      alert('Failed to delete reviewer');
    }
  };

  // 🔹 Search filter
  const filtered = reviewers.filter(r =>
    r.fullName.toLowerCase().includes(search.toLowerCase()) ||
    r.email.toLowerCase().includes(search.toLowerCase()) ||
    r.reviewerId.toLowerCase().includes(search.toLowerCase())
  );

  // 🔹 Pagination
  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  // 🔹 CSV export
  const csvData = filtered.map(r => ({
    Name: r.fullName,
    Email: r.email,
    ReviewerID: r.reviewerId,
    Status: r.status,
  }));

  // 🔹 PDF export
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Reviewer List', 14, 20);

    autoTable(doc, {
      startY: 30,
      head: [['Name', 'Email', 'Reviewer ID', 'Status']],
      body: filtered.map(r => [
        r.fullName,
        r.email,
        r.reviewerId,
        r.status
      ]),
    });

    doc.save('Reviewers.pdf');
  };

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (error) return <p className="text-center text-danger mt-4">{error}</p>;

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Manage Reviewers</h2>

      <div className="d-flex justify-content-between mb-3">

        <input
          type="text"
          className="form-control w-50"
          placeholder="Search reviewers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div>
          <CSVLink
            data={csvData}
            filename="Reviewers.csv"
            className="btn btn-outline-success me-2"
          >
            Export CSV
          </CSVLink>

          <button
            className="btn btn-outline-danger"
            onClick={exportPDF}
          >
            Export PDF
          </button>
        </div>
      </div>

      <div className="table-responsive">

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Name</th>
              <th>Email</th>
              <th>Reviewer ID</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginated.map((r, index) => (
              <tr key={r._id}>

                <td>{(page - 1) * itemsPerPage + index + 1}</td>

                <td>
                  {r.image ? (
                    <img
                      src={`https://voxify-ia09.onrender.com/uploads/reviewers/${r.image}`}
                      alt="Reviewer"
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: '50%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : 'No Image'}
                </td>

                <td>{r.fullName}</td>
                <td>{r.email}</td>
                <td>{r.reviewerId}</td>

                <td>
                  <span
                    className={`badge bg-${r.status === 'Approved'
                      ? 'success'
                      : r.status === 'Blocked'
                        ? 'danger'
                        : 'secondary'
                      }`}
                  >
                    {r.status}
                  </span>
                </td>

                <td>

                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => updateStatus(r._id, 'Approved')}
                    disabled={updatingId === r._id}
                  >
                    {updatingId === r._id ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      'Approve'
                    )}
                  </button>

                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => updateStatus(r._id, 'Blocked')}
                    disabled={updatingId === r._id}
                  >
                    {updatingId === r._id ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      'Block'
                    )}
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => deleteReviewer(r._id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* Pagination */}

      <div className="text-center mt-3">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn btn-sm mx-1 ${page === i + 1
              ? 'btn-primary'
              : 'btn-outline-primary'
              }`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

    </div>
  );
}