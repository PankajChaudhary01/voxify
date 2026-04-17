const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Campaign = require('../models/Campaign');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../uploads/campaigns');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// POST: Create campaign
router.post('/', upload.array('media', 5), async (req, res) => {
  try {
    const { candidateId, title, description, manifesto, startDate, endDate, socialLinks } = req.body;
    const media = req.files.map(file => file.filename);

    const campaign = new Campaign({
      candidateId,
      title,
      description,
      manifesto,
      media,
      socialLinks: JSON.parse(socialLinks),
      startDate,
      endDate,
      status: 'published',
    });

    await campaign.save();
    res.status(201).json(campaign);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET: Campaigns by candidateId
router.get('/:candidateId', async (req, res) => {
  try {
    const campaigns = await Campaign.find({ candidateId: req.params.candidateId });
    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
