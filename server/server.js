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
// app.use(express.json());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static('uploads'));

connectDB(); // <---- Connect to MongoDB

app.use('/api/auth', authRoutes);
app.use('/api/elections', electionRoutes);
app.use('/api/candidates', candidateRoute);
app.use('/api/reviewers', ReviewerRoutes);
app.use('/api/review', ReviewRoutes);
app.use('/api/campaigns', campaignsRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
