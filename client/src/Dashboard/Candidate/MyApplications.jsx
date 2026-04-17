import React, { useEffect, useState } from 'react';

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadApplications = async () => {
    try {
      const response = await fetch('https://voxify-ia09.onrender.com/api/applications');
      if (!response.ok) throw new Error('Failed to fetch applications');
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.error('Failed to fetch applications', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleDelete = async id => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        const response = await fetch(`https://voxify-ia09.onrender.com/api/applications/${id}`, {
          method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete application');
        loadApplications();
      } catch (error) {
        console.error(error);
      }
    }
  };

  if (loading) return <div className="container py-5">Loading...</div>;

  return (
    <div className="container py-5">
      <h2>My Applications</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Election</th>
            <th>Status</th>
            <th>Applied On</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                No applications found.
              </td>
            </tr>
          ) : (
            applications.map(app => (
              <tr key={app._id}>
                <td>{app.electionType}</td>
                <td>{app.status}</td>
                <td>{new Date(app.appliedOn).toLocaleDateString()}</td>
                <td>
                  <button
                    onClick={() => handleDelete(app._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
