import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CSVLink } from 'react-csv';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function ManageCandidates() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusLoadingId, setStatusLoadingId] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const storedUser = localStorage.getItem('loggedInUser');
      const parsedUser = JSON.parse(storedUser);
      const committeeId = parsedUser?.id;

      if (!committeeId) return;

      const res = await axios.get(`https://voxify-ia09.onrender.com/api/candidates?committeeId=${committeeId}`);
      setApplications(res.data);
      console.log(res.data)
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    setStatusLoadingId(id);

    try {
      await axios.patch(
        `https://voxify-ia09.onrender.com/api/candidates/${id}`,
        { status }
      );

      setApplications(prev =>
        prev.map(app =>
          app._id === id ? { ...app, status } : app
        )
      );

    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status');
    } finally {
      setStatusLoadingId(null);
    }
  };

  const deleteCandidate = async (id) => {
    if (!window.confirm('Are you sure you want to delete this candidate?')) return;
    try {
      await axios.delete(`https://voxify-ia09.onrender.com/api/candidates/${id}`);
      await fetchApplications();
    } catch (err) {
      console.error('Error deleting candidate:', err);
      alert('Failed to delete candidate');
    }
  };

  const filtered = applications.filter(app =>
    app.fullName.toLowerCase().includes(search.toLowerCase()) ||
    app.election?.title?.toLowerCase().includes(search.toLowerCase())
  );

  const csvData = filtered.map(app => ({
    FullName: app.fullName,
    Election: app.electionId.title || 'N/A',
    Manifesto: app.manifesto,
    Status: app.status,
    AppliedOn: new Date(app.appliedOn).toLocaleString()
  }));

  const handlePDFExport = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Candidate Applications', 14, 20);
    const tableData = filtered.map((app, index) => [
      index + 1,
      app.fullName,
      app.electionId.title || 'N/A',
      app.manifesto,
      app.status,
      new Date(app.appliedOn).toLocaleString()
    ]);
    autoTable(doc, {
      startY: 30,
      head: [['#', 'Name', 'Election', 'Manifesto', 'Status', 'Applied On']],
      body: tableData,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [41, 128, 185], textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [245, 245, 245] },
    });
    doc.save('candidates.pdf');
  };

  const paginated = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">🧑‍💼 Manage Candidate Applications</h2>
        <div>
          <CSVLink data={csvData} filename="candidates.csv" className="btn btn-success me-2">Export CSV</CSVLink>
          <button className="btn btn-danger" onClick={handlePDFExport}>Export PDF</button>
        </div>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by name ..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <div className="text-center text-muted">Loading applications...</div>
      ) : paginated.length === 0 ? (
        <p className="text-muted text-center">No candidate applications found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped align-middle shadow-sm">
            <thead className="table-dark text-center">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Full Name</th>
                <th>Election Title</th>
                <th>Manifesto</th>
                <th>Status</th>
                <th>Applied On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((app, index) => (
                <tr key={app._id}>
                  <td className="text-center">{(page - 1) * itemsPerPage + index + 1}</td>
                  <td className="text-center">
                    {app.image ? (
                      <img
                        src={`https://voxify-ia09.onrender.com/uploads/candidates/${app.image}`}
                        alt="Candidate"
                        style={{ height: '60px', width: '60px', objectFit: 'cover', borderRadius: '50%' }}
                      />
                    ) : (
                      <span className="text-muted">No image</span>
                    )}
                  </td>
                  <td>{app.fullName}</td>
                  <td>{app.electionId.title || 'N/A'}</td>
                  <td>{app.manifesto}</td>
                  <td className="text-center">
                    <span className={`badge bg-${app.status === 'Approved' ? 'success' : app.status === 'Rejected' ? 'danger' : 'secondary'}`}>{app.status}</span>
                  </td>
                  <td>{new Date(app.appliedOn).toLocaleString()}</td>
                  <td className="text-center">
                    {statusLoadingId === app._id ? (
                      <span className="text-primary fw-semibold">Updating...</span>
                    ) : (
                      <>
                        <button
                          className="btn btn-sm btn-success me-2"
                          onClick={() => updateStatus(app._id, 'Approved')}
                          disabled={statusLoadingId === app._id || app.status === 'Approved'}
                        >
                          {statusLoadingId === app._id ? (
                            <span className="spinner-border spinner-border-sm"></span>
                          ) : (
                            'Approve'
                          )}
                        </button>

                        <button
                          className="btn btn-sm btn-danger me-2"
                          onClick={() => updateStatus(app._id, 'Rejected')}
                          disabled={statusLoadingId === app._id || app.status === 'Rejected'}
                        >
                          {statusLoadingId === app._id ? (
                            <span className="spinner-border spinner-border-sm"></span>
                          ) : (
                            'Reject'
                          )}
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => deleteCandidate(app._id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="d-flex justify-content-center mt-3">
        <nav>
          <ul className="pagination">
            {[...Array(totalPages)].map((_, i) => (
              <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                <button className="page-link" onClick={() => setPage(i + 1)}>{i + 1}</button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
