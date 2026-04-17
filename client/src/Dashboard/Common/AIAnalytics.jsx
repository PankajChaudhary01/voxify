import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell,
  PieChart, Pie
} from 'recharts';

export default function AIAnalytics() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc949'];
  const { id } = useParams();

  useEffect(() => {
    fetchAnalytics();
  }, [id]); 


  const fetchAnalytics = async () => {
    try {
      const res = await axios.get(
        `https://voxify-ia09.onrender.com/api/review/ai-analytics?electionId=${id}`
      );
      setData(res.data);
    } catch (err) {
      console.error("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  const getBadge = (score) => {
    if (score >= 70) return "🟢 Strong Positive";
    if (score >= 40) return "🟡 Neutral";
    return "🔴 Negative";
  };

  if (loading) {
    return <div className="container py-5 text-center"><h4>Loading analytics...</h4></div>;
  }

  if (data.length === 0) {
    return <div className="container py-5 text-center"><h5>No analytics data available</h5></div>;
  }

  // Prepare Chart Data
  const chartData = data.map((item, index) => ({
    name: item.name,
    score: item.avgScore,
    reviews: item.totalReviews
  }));

  const rankedData = [...chartData].sort((a, b) => b.score - a.score);

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-5">📊 AI Results & Analytics</h2>

      {/* TOP CARDS */}
      <div className="row mb-5">
        {rankedData.map((item, index) => (
          <div key={index} className="col-md-4 mb-4">
            <div className="card shadow border-0 text-center p-4 rounded-4">
              <h4 className="text-primary fw-bold">#{index + 1}</h4>
              <h5>{item.name}</h5>

              <h2
                style={{
                  color:
                    item.score >= 70 ? "green" :
                      item.score >= 40 ? "orange" : "red"
                }}
              >
                {item.score}
              </h2>

              <p>{getBadge(item.score)}</p>
              <small className="text-muted">📝 {item.reviews} Reviews</small>
            </div>
          </div>
        ))}
      </div>

      {/* CHARTS */}
      <div className="row mb-5">

        {/* BAR CHART */}
        <div className="col-lg-6">
          <div className="shadow rounded-4 p-4 bg-white">
            <h5 className="text-center mb-4">📊 AI Score Comparison</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score">
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="col-lg-6">
          <div className="shadow rounded-4 p-4 bg-white">
            <h5 className="text-center mb-4">🟠 Score Distribution</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="score"
                  nameKey="name"
                  outerRadius={100}
                  label={({ name, percent }) =>
                    `${name} (${(percent * 100).toFixed(1)}%)`
                  }
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* RANKING TABLE */}
      <div className="shadow rounded-4 p-4 bg-white">
        <h5 className="text-center mb-4">🏆 Candidate Rankings</h5>

        <div className="table-responsive">
          <table className="table table-bordered text-center">
            <thead className="table-light">
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>AI Score</th>
                <th>Reviews</th>
                <th>Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {rankedData.map((item, index) => (
                <tr key={index}>
                  <td><strong>{index + 1}</strong></td>
                  <td>{item.name}</td>
                  <td>{item.score}</td>
                  <td>{item.reviews}</td>
                  <td>{getBadge(item.score)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}