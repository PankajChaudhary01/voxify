import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash, FaDownload } from 'react-icons/fa';
import { CSVLink } from 'react-csv';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // use as a function, NOT just import
import { Link } from 'react-router-dom'

export default function ShowElections() {
  const [elections, setElections] = useState([]);
  const [editElection, setEditElection] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    try {
      const storedUser = localStorage.getItem('loggedInUser');
      const user = storedUser ? JSON.parse(storedUser) : {};
      const committeeId = user?.id || '';

      const res = await axios.get(`https://voxify-ia09.onrender.com/api/elections/committee/${committeeId}`);
      const filtered = res.data.filter(
        e => e.electionCommitteeId?.toString() === committeeId
      );

      setElections(filtered);
    } catch (err) {
      console.error('Error fetching elections:', err);
    }
  };

  const deleteElection = async (id) => {
    if (window.confirm("Are you sure you want to delete this election?")) {
      try {
        await axios.delete(`https://voxify-ia09.onrender.com/api/elections/${id}`);
        fetchElections();
      } catch (err) {
        console.error('Error deleting:', err);
      }
    }
  };

  const handleEditChange = (e) => {
    setEditElection({ ...editElection, [e.target.name]: e.target.value });
  };

  const saveChanges = async () => {
    try {
      await axios.put(`https://voxify-ia09.onrender.com/api/elections/${editElection._id}`, editElection);
      setEditElection(null);
      fetchElections();
    } catch (err) {
      console.error('Error updating:', err);
    }
  };

  const handlePDFExport = () => {
    if (!filteredElections.length) return;
    const doc = new jsPDF();

    // Title
    doc.setFontSize(16);
    doc.setTextColor(40);
    doc.text('Elections List', 14, 20);

    // Table Data
    const tableData = filteredElections.map(e => [
      e.title,
      e.electionType,
      e.description,
      new Date(e.startDateTime).toLocaleString(),
      new Date(e.endDateTime).toLocaleString(),
    ]);

    // ✅ Correct usage of autoTable
    autoTable(doc, {
      startY: 30,
      head: [['Title', 'Type', 'Description', 'Start', 'End']],
      body: tableData,
      styles: {
        fontSize: 10,
        cellPadding: 4,
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontStyle: 'bold',
      },
      alternateRowStyles: { fillColor: [240, 240, 240] },
    });

    doc.save('elections.pdf');
  };


  const filteredElections = elections.filter(e =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.electionType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredElections.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredElections.length / itemsPerPage);

  const formatDateTimeLocal = (date) => {
    if (!date) return '';

    const d = new Date(date);

    const pad = (n) => n.toString().padStart(2, '0');

    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-primary">🗳️ Your Created Elections</h3>
        <div>
          <button onClick={handlePDFExport} className="btn btn-sm btn-outline-dark me-2">
            <FaDownload className="me-1" /> PDF
          </button>
          <CSVLink
            data={filteredElections}
            filename={'elections.csv'}
            className="btn btn-sm btn-outline-dark"
          >
            <FaDownload className="me-1" /> CSV
          </CSVLink>
        </div>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search by title or type..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {currentItems.map((e) => (
        <div key={e._id} className="card shadow-sm mb-4 border-0 rounded-4">
          <div className="card-body">
            <h5 className="card-title text-primary mb-2">{e.title}</h5>
            <p className="mb-1"><strong>Type:</strong> {e.electionType}</p>
            <p className="mb-1"><strong>Description:</strong> {e.description}</p>
            <p className="mb-1"><strong>Start:</strong> {new Date(e.startDateTime).toLocaleString()}</p>
            <p className="mb-1"><strong>End:</strong> {new Date(e.endDateTime).toLocaleString()}</p>
            <p className="mb-1">
              <strong>Status:</strong>
              <span className="badge bg-info ms-2">{e.status}</span>
            </p>
            <div className="mt-3">
              <Link
                to={`/election-committee/manage-candidates`}
                className="btn btn-sm btn-outline-success me-2"
              >
                View Candidates
              </Link>
              <button
                className="btn btn-sm btn-outline-primary me-2"
                data-bs-toggle="modal"
                data-bs-target="#editModal"
                onClick={() => setEditElection(e)}
              >
                <FaEdit className="me-1" /> Edit
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                disabled={e.status === 'Active'}
                onClick={() => deleteElection(e._id)}
              >
                <FaTrash className="me-1" /> Delete
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-4">
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            className={`btn btn-sm me-2 ${currentPage === idx + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setCurrentPage(idx + 1)}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      {/* Edit Modal */}
      <div className="modal fade" id="editModal" tabIndex="-1" aria-labelledby="editModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content shadow-sm border-0 rounded-4">
            <div className="modal-header bg-primary text-white rounded-top-4">
              <h5 className="modal-title">✏️ Edit Election</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {editElection && (
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Title</label>
                      <input
                        type="text"
                        name="title"
                        value={editElection.title}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Type</label>
                      <select
                        name="electionType"
                        className="form-select"
                        value={editElection.electionType}
                        onChange={handleEditChange}
                      >
                        <option>Association Election</option>
                        <option>Housing Society Voting</option>
                        <option>Political Voting</option>
                        <option>Shareholder Voting</option>
                        <option>Club Voting</option>
                        <option>Student Voting</option>
                        <option>Corporate Voting</option>
                        <option>NGO Voting</option>
                        <option>Government Elections</option>
                      </select>
                    </div>
                    <div className="col-md-12">
                      <label className="form-label fw-semibold">Description</label>
                      <input
                        type="text"
                        name="description"
                        value={editElection.description}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    </div>
                    <div className="col-md-12">
                      <label className="form-label fw-semibold">Status</label>
                      <select
                        name="status"
                        className="form-select"
                        value={editElection.status || 'Upcoming'}
                        onChange={handleEditChange}
                      >
                        <option value="Upcoming">Upcoming</option>
                        <option value="Active">Active</option>
                        <option value="Closed">Closed</option>
                        <option value="ResultDeclared">Result Declared</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Start DateTime</label>
                      <input
                        type="datetime-local"
                        name="startDateTime"
                        value={formatDateTimeLocal(editElection.startDateTime)}
                        onChange={handleEditChange}
                        className="form-control"
                      />

                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">End DateTime</label>

                      <input
                        type="datetime-local"
                        name="endDateTime"
                        value={formatDateTimeLocal(editElection.endDateTime)}
                        onChange={handleEditChange}
                        className="form-control"
                      />
                    </div>


                  </div>
                </form>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={saveChanges}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
