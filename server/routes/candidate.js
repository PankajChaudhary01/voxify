const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');
const Election = require('../models/Election');
const Campaign = require('../models/Campaign');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');

const bcrypt = require('bcryptjs');
require('dotenv').config(); // Make sure your .env file is loaded

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, '../uploads/candidates');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// Configure Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) cb(null, true);
  else cb(new Error('Only image files are allowed'), false);
};
const upload = multer({ storage, fileFilter });

// Email function
const sendStatusEmail = async (to, fullName, password, status) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  const mailOptions = {
    from: `"Election Committee" <${process.env.EMAIL_USER}>`,
    to,
    subject: '📢 Your Candidature Status Has Been Updated',
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
      <div style="text-align: center; padding-bottom: 10px;">
        <h2 style="color: #2c3e50;">Election Committee Notification</h2>
      </div>
      <div style="padding: 20px; background-color: #f9f9f9; border-radius: 6px;">
        <p style="font-size: 16px;">Dear <strong>${fullName}</strong>,</p>
        <p style="font-size: 16px; line-height: 1.5;">
          We would like to inform you that your candidate application status has been updated.
        </p>
        <p style="font-size: 16px; line-height: 1.5;">
          <strong>Status:</strong> 
          <span style="color: ${status.toLowerCase() === 'approved' ? '#27ae60' : status.toLowerCase() === 'rejected' ? '#c0392b' : '#2980b9'};">
            ${status}
          </span>
        </p>
        <hr style="margin: 20px 0;">
        <p style="font-size: 16px; line-height: 1.5;">
          <strong>Your login credentials:</strong><br>
          <strong>Email:</strong> ${to}<br>
          <strong>Password:</strong> ${password}
        </p>
        <p style="font-size: 14px; color: #e67e22;">Please keep this information secure.</p>
        <p style="font-size: 16px;">Thank you for your participation and interest.</p>
      </div>
      <div style="text-align: center; margin-top: 30px;">
        <p style="font-size: 14px; color: #777;">Regards,</p>
        <p style="font-size: 14px; font-weight: bold; color: #2c3e50;">Election Committee</p>
      </div>
    </div>
  `,
  };


  try {
    await transporter.sendMail(mailOptions);
    console.log('Status update email sent to', to);
  } catch (error) {
    console.error('Email sending error:', error);
  }
};

// 👉 POST: Candidate Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ msg: 'Email and password are required' });
    }

    const candidate = await Candidate.findOne({ email:req.body.email });
    if (!candidate) {
      return res.status(401).json({ msg: 'Invalid credentials' });
    }

    // For simplicity, compare plain-text password (for production use bcrypt)
    if (candidate.password !== password) {
      return res.status(401).json({ msg: 'Invalid credentials' });
    }

    // Simulate token (replace with JWT if needed)
    const token = `candidate-${candidate._id}`;

    res.json({
      token,
      user: {
        // id: candidate._id,
        // fullName: candidate.fullName,
        // email: candidate.email,
        // role: 'candidate',
        // status: candidate.status
        id: candidate._id,
        electionCommitteeId: candidate.electionCommitteeId,
        fullName: candidate.fullName,
        email: candidate.email,
        role: 'candidate',
        status: candidate.status,
        image: candidate.image,
        candidateId: candidate.candidateId
      }
    });
  } catch (error) {
    console.error('Candidate login error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});


router.post('/', upload.single('image'), async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      electionId,
      manifesto,
      electionCommitteeId
    } = req.body;

    if (!fullName || !email || !electionId || !manifesto) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    // 1️⃣ Check election
    const election = await Election.findById(electionId);
    if (!election) {
      return res.status(400).json({ error: 'Invalid election selected' });
    }

    // 2️⃣ Prevent applying to closed elections
    if (election.status === 'Closed' || election.status === 'ResultDeclared') {
      return res.status(400).json({ error: 'Election is not accepting applications' });
    }

    // 3️⃣ Check duplicate email
    const existing = await Candidate.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Email already registered as candidate' });
    }

    // 4️⃣ Hash password (if provided)
    // let hashedPassword = null;
    // if (password) {
    //   hashedPassword = await bcrypt.hash(password, 10);
    // }

    const imagePath = req.file ? req.file.filename : null;

    const application = new Candidate({
      fullName,
      email,
      password: password,
      electionId,
      manifesto,
      image: imagePath,
      electionCommitteeId,
      status: 'Pending'
    });

    await application.save();

    res.status(201).json({
      message: 'Candidate application submitted successfully',
      candidate: application
    });

  } catch (error) {
    console.error('Error creating candidate application:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/', async (req, res) => {
  const committeeId = req.query.committeeId;

  try {
    const applications = await Candidate.find({ electionCommitteeId: committeeId })
      .populate({
        path: 'electionId',
        select: 'title', // only get election title
      });

    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// 👉 PATCH: Update candidate status and send email
router.patch('/:id', async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) return res.status(404).json({ error: 'Application not found' });

    candidate.status = req.body.status;
    await candidate.save();

    // Send status update email
    await sendStatusEmail(candidate.email, candidate.fullName, candidate.password, candidate.status);

    res.json(candidate);
  } catch (err) {
    console.error('Error updating status:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// 👉 DELETE: Application by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Candidate.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Application not found' });

    // Delete associated image
    if (deleted.image) {
      const imagePath = path.join(uploadDir, deleted.image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/elections', async (req, res) => {
  try {
    const { electionCommitteeId } = req.query;

    if (!electionCommitteeId) return res.status(400).json({ error: 'electionCommitteeId is required' });

    // Optional: check if any voter exists for that committee
    const candidates = await Candidate.find({ electionCommitteeId });

    if (candidates.length === 0) return res.status(404).json({ error: 'No candidates found for this committee' });

    // Fetch elections for this committee
    const elections = await Election.find({ electionCommitteeId }).sort({ startDateTime: 1 });

    res.json(elections);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get("/candidateProfile/:id", async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ error: "Candidate not found" });
    }

    const campaigns = await Campaign.find({ candidateId: req.params.id });

    res.json({
      fullName: candidate.fullName,
      image: candidate.image,
      manifesto: candidate.manifesto,
      campaigns: campaigns.map(c => ({
        title: c.title,
        description: c.description
      }))
    });
  } catch (err) {
    console.error("Error fetching candidate profile:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
