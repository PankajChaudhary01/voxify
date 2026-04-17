const express = require('express');
const router = express.Router();
const Election = require('../models/Election');
const mongoose = require("mongoose");
// POST /api/elections
router.post('/', async (req, res) => {
  const {
    title,
    description,
    electionType,
    startDateTime,
    endDateTime,
    electionCommitteeId,
    allowReviews,
    scoringMethod,
    isPublic
  } = req.body;

  // 1️⃣ Basic Validation
  if (!title || !description || !electionType || !startDateTime || !endDateTime || !electionCommitteeId) {
    return res.status(400).json({ message: 'All required fields must be provided.' });
  }

  try {
    const start = new Date(startDateTime);
    const end = new Date(endDateTime);
    const now = new Date();

    // 2️⃣ Date Validation
    if (end <= start) {
      return res.status(400).json({ message: 'End date must be after start date.' });
    }

    // 3️⃣ Prevent past elections
    if (end <= now) {
      return res.status(400).json({ message: 'Election cannot end in the past.' });
    }

    // 4️⃣ Auto Status Logic
    let status = 'Upcoming';
    if (start <= now && end > now) {
      status = 'Active';
    }

    const newElection = new Election({
      title,
      description,
      electionType,
      electionCommitteeId,
      startDateTime: start,
      endDateTime: end,
      allowReviews: allowReviews ?? true,
      scoringMethod: scoringMethod ?? 'AverageScore',
      isPublic: isPublic ?? true,
      status
    });

    const savedElection = await newElection.save();

    res.status(201).json({
      message: 'Election created successfully',
      election: savedElection
    });

  } catch (err) {
    console.error('Error saving election:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
});
router.get('/', async (req, res) => {
  try {
    const elections = await Election
      .find()
      .sort({ createdAt: -1 });

    res.json(elections);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch elections' });
  }
});
// GET elections by committee
router.get('/committee/:id', async (req, res) => {
  try {
    const elections = await Election
      .find({ electionCommitteeId: req.params.id })
      .sort({ createdAt: -1 });

    res.json(elections);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch elections' });
  }
});
// GET a specific election by ID (used to get election title)
router.get('/elections/:electionId', async (req, res) => {
  try {
    const { electionId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(electionId)) {
      return res.status(400).json({ error: 'Invalid election ID' });
    }
    
    const election = await Election.findById(electionId);
    if (!election) {
      return res.status(404).json({ error: 'Election not found' });
    }

    res.json(election);
    console.log(election);
  } catch (err) {
    console.error('Error fetching election:', err);
    res.status(500).json({ error: 'Server error' });
  }
});


// PUT update election
router.put('/:id', async (req, res) => {
  try {
    const updatedElection = await Election.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedElection);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update election' });
  }
});

// DELETE election
router.delete('/:id', async (req, res) => {
  try {
    await Election.findByIdAndDelete(req.params.id);
    res.json({ message: 'Election deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete election' });
  }
});


router.get('/upcoming-elections', async (req, res) => {
  try {
    const now = new Date();
    // const upcomingElections = await Election.find({ startDateTime: { $gt: now } })
    const upcomingElections = await Election.find()
      .select('_id title'); // only send id and title
    res.json(upcomingElections);
    // console.log(upcomingElections);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
