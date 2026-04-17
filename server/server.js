const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const electionRoutes = require('./routes/electionRoutes');
const candidateRoute = require('./routes/candidate');
const ReviewerRoutes  = require('./routes/Reviewer');
const campaignsRoutes=require('./routes/campaigns')
const ReviewRoutes=require("./routes/Review");
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static('uploads'));

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/elections', electionRoutes);
app.use('/api/candidates', candidateRoute);
app.use('/api/reviewers', ReviewerRoutes);
app.use('/api/review', ReviewRoutes);
app.use('/api/campaigns', campaignsRoutes);

// ✅ ADD THIS ROOT ROUTE
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Voxify API is running',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      elections: '/api/elections',
      candidates: '/api/candidates',
      reviewers: '/api/reviewers',
      reviews: '/api/review',
      campaigns: '/api/campaigns'
    }
  });
});

// ✅ OPTIONAL: 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    requestedUrl: req.originalUrl
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));