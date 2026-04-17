import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell, PieChart, Pie
} from 'recharts';

export default function ResultsByElection() {
  const { electionId } = useParams();
  const [results, setResults] = useState([]);
  const [electionTitle, setElectionTitle] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [countdown, setCountdown] = useState('');
  const [winner, setWinner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const COLORS = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc949'];

  useEffect(() => {
    async function fetchResults() {
      try {
        const res = await axios.get(`https://voxify-ia09.onrender.com/api/reviewers/results/${electionId}`);
        setResults(res.data);

        const electionRes = await axios.get(`https://voxify-ia09.onrender.com/api/elections/elections/${electionId}`);
        const electionData = electionRes.data;

        setElectionTitle(electionData.title);
        setStartTime(new Date(electionData.startDateTime));
        setEndTime(new Date(electionData.endDateTime));

        setLoading(false);
      } catch (err) {
        setError('⚠️ Failed to load results');
        setLoading(false);
      }
    }
    fetchResults();
  }, [electionId]);

  useEffect(() => {
    if (!endTime) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(endTime).getTime() - now;

      if (distance < 0) {
        setCountdown('Election Ended');
        clearInterval(interval);

        if (results.length > 0) {
          const maxVotes = Math.max(...results.map(c => c.totalVotes));
          const topCandidates = results.filter(c => c.totalVotes === maxVotes);

          if (topCandidates.length === 1) {
            setWinner(topCandidates[0]);
          } else {
            setWinner({ fullName: 'Tie between candidates', totalVotes: maxVotes });
          }
        }
      } else {
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        setCountdown(`${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime, results]);

  if (loading) return <div className="container py-5 text-center"><h4>Loading results...</h4></div>;
  if (error) return <div className="container py-5 text-danger text-center"><h4>{error}</h4></div>;

  const chartData = results.map((candidate, index) => ({
    name: candidate.fullName || `Candidate ${index + 1}`,
    votes: candidate.totalVotes || 0
  }));

  const totalVotes = chartData.reduce((acc, curr) => acc + curr.votes, 0);
  const maxVotes = Math.max(...chartData.map(c => c.votes));
  const isTie = chartData.filter(c => c.votes === maxVotes).length > 1;

  const rankedData = [...chartData].sort((a, b) => b.votes - a.votes);

  return (
    <div className="container py-5">
      <div className="card border-0 shadow-lg rounded-4 mb-5 bg-light">
        <div className="card-body text-center py-5 px-4">
          <h2 className="mb-3 fw-bold text-primary display-5">🗳️ Live Election Results</h2>

          <h5 className="text-dark mb-4">Election: <span className="fw-semibold">{electionTitle}</span></h5>

          <div className="d-flex flex-column flex-md-row justify-content-center gap-4 mb-4">
            <div className="bg-white border rounded-3 p-3 shadow-sm w-100">
              <strong className="text-secondary d-block">Start</strong>
              <span className="text-dark">{startTime && new Date(startTime).toLocaleString()}</span>
            </div>
            <div className="bg-white border rounded-3 p-3 shadow-sm w-100">
              <strong className="text-secondary d-block">End</strong>
              <span className="text-dark">{endTime && new Date(endTime).toLocaleString()}</span>
            </div>
            <div className="bg-white border rounded-3 p-3 shadow-sm w-100">
              <strong className="text-secondary d-block">Countdown</strong>
              <span className={`fw-bold ${countdown === 'Election Ended' ? 'text-danger' : 'text-success'}`}>
                {countdown}
              </span>
            </div>
          </div>

          {countdown === 'Election Ended' && winner && (
            <div className="alert alert-success mt-3 fs-5 fw-medium rounded-3 shadow-sm">
              🎉 <strong>Winner:</strong> {winner.fullName} with <strong>{winner.totalVotes}</strong> votes
            </div>
          )}

          <p className="mt-4 text-muted fs-6">
            🧾 <strong>Total Votes:</strong> {totalVotes}
          </p>
        </div>
      </div>


      {results.length === 0 ? (
        <p className="text-center">No votes cast yet.</p>
      ) : (
        <>
          {isTie && (
            <div className="alert alert-warning text-center">
              ⚠️ <strong>Tie detected!</strong> Multiple candidates have equal top votes.
            </div>
          )}

          {/* Charts */}
          <div className="row g-4 mb-5">
            <div className="col-lg-6">
              <div className="rounded-4 shadow p-4 bg-white bg-opacity-75">
                <h5 className="text-center mb-4">📊 Vote Count (Bar Chart)</h5>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="name" tick={{ fontSize: 13 }} angle={-15} textAnchor="end" />
                    <YAxis allowDecimals={false} tick={{ fontSize: 13 }} />
                    <Tooltip />
                    <Bar dataKey="votes" radius={[12, 12, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="rounded-4 shadow p-4 bg-white bg-opacity-75">
                <h5 className="text-center mb-4">🟠 Vote Share (Pie Chart)</h5>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="votes"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(1)}%)`}
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value} votes`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Ranking Table */}
          <div className="rounded-4 shadow bg-white bg-opacity-75 p-4 mb-5">
            <h5 className="text-center mb-4">🏆 Candidate Rankings</h5>
            <div className="table-responsive">
              <table className="table table-bordered table-striped align-middle text-center">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">Candidate</th>
                    <th scope="col">Votes</th>
                    <th scope="col">Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {rankedData.map((candidate, index) => (
                    <tr key={index}>
                      <td><strong>{index + 1}</strong></td>
                      <td>{candidate.name}</td>
                      <td>{candidate.votes}</td>
                      <td>{((candidate.votes / totalVotes) * 100).toFixed(2)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Vote List */}
          <div className="mt-4">
            <h5 className="mb-3 text-dark text-center">📋 Candidate Vote Details</h5>
            <div className="row">
              {chartData.map((candidate, idx) => {
                const isTop = candidate.votes === maxVotes;
                const color = COLORS[idx % COLORS.length];
                const initials = candidate.name.split(" ").map(word => word[0]).join("").toUpperCase();
                return (
                  <div key={idx} className="col-md-6 mb-3">
                    <div
                      className={`d-flex align-items-center justify-content-between p-3 rounded-3 shadow-sm ${isTop ? 'bg-success bg-opacity-10' : 'bg-light'}`}
                      style={{ borderLeft: `5px solid ${color}` }}
                    >
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-circle me-3"
                          style={{
                            width: 40,
                            height: 40,
                            backgroundColor: color,
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 'bold',
                            fontSize: '16px'
                          }}
                        >
                          {initials}
                        </div>
                        <div>
                          <strong>{candidate.name}</strong>
                          {isTop && !isTie && <span className="badge bg-success ms-2">Top</span>}
                        </div>
                      </div>
                      <span className="badge bg-dark fs-6">{candidate.votes} votes</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
