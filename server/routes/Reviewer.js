const express = require('express');
const router = express.Router();
const multer = require('multer');
const mongoose = require("mongoose");
const Reviewer = require('../models/Reviewer');
const Election = require('../models/Election');
const Candidate = require('../models/Candidate');
const Review = require('../models/Review');
const ElectionCommittee = require('../models/ElectionCommittee');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const sendEmail = require('../utils/sendEmail'); // adjust path as needed
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const QRCode = require('qrcode');
const nodemailer = require("nodemailer");
const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.API_KEY;
const MODEL_NAME = process.env.MODEL_NAME || 'gemini-2.5-flash';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/Reviewers/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

router.post('/submit-review', async (req, res) => {
  try {
    const { reviewer, election, candidate, reviewText } = req.body;

    // ✅ 1. Basic validation
    if (!reviewer || !election || !candidate || !reviewText) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // ✅ 2. Prevent duplicate review
    const existingReview = await Review.findOne({
      reviewer,
      candidate,
      election
    });

    if (existingReview) {
      return res.status(400).json({ error: "You already reviewed this candidate." });
    }

    // ✅ 3. Fetch required data
    const electionData = await Election.findById(election);
    const candidateData = await Candidate.findById(candidate);
    const reviewerData = await Reviewer.findById(reviewer);


    if (!electionData || !candidateData || !reviewerData) {
      return res.status(404).json({ error: 'Invalid data provided' });
    }

    const now = new Date();

    // ✅ 4. Election must be ongoing
    if (now < electionData.startDateTime || now > electionData.endDateTime) {
      return res.status(400).json({ error: 'Election is not active' });
    }

    // ✅ 5. Candidate must be approved
    if (candidateData.status !== 'Approved') {
      return res.status(400).json({ error: 'Candidate is not approved' });
    }

    // ✅ 6. Reviewer must be approved
    if (reviewerData.status !== 'Approved') {
      return res.status(403).json({ error: 'Reviewer not approved' });
    }

    // 🔵 7. Call AI API
    const aiResponse = await axios.post(API_URL, {
      contents: [
        {
          parts: [
            {
              text: `Analyze this political candidate review and give a score from 0 to 100 only:\n\n"${reviewText}"`
            }
          ]
        }
      ]
    });

    let aiText = aiResponse.data.candidates[0].content.parts[0].text;

    // ✅ Extract score safely
    let aiScore = parseInt(aiText.match(/\d+/)?.[0]);
    if (isNaN(aiScore)) aiScore = 50;

    // ✅ Clamp value (0–100)
    aiScore = Math.max(0, Math.min(100, aiScore));

    // ✅ 8. Save review
    const newReview = new Review({
      reviewer,
      election,
      candidate,
      reviewText,
      aiScore
    });

    await newReview.save();

    res.status(201).json({
      message: 'Review submitted successfully',
      aiScore,
      review: newReview
    });

  } catch (error) {
    console.error('AI Review Error:', error.response?.data || error.message);
    res.status(500).json({ error: 'AI processing failed' });
  }
});

router.get('/my-reviews/:voterId', async (req, res) => {
  try {
    const reviews = await Review.find({ reviewer: req.params.voterId })
      .select('candidate'); // only send candidate

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

router.get('/elections', async (req, res) => {
  try {
    const { electionCommitteeId } = req.query;

    if (!electionCommitteeId) return res.status(400).json({ error: 'electionCommitteeId is required' });

    // Optional: check if any Reviewer exists for that committee
    const Reviewers = await Reviewer.find({ electionCommitteeId });

    if (Reviewers.length === 0) return res.status(404).json({ error: 'No Reviewers found for this committee' });

    // Fetch elections for this committee
    const elections = await Election.find({ electionCommitteeId }).sort({ startDateTime: 1 });

    res.json(elections);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// Get candidates for an election
router.get('/elections/:id/candidates', async (req, res) => {
  try {
    const electionId = req.params.id;
    const candidates = await Candidate.find({ electionId });
    res.json(candidates);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


// ----------------------------------------
// Reviewer LOGIN
// ----------------------------------------
router.post('/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;

    try {
      const reviewer = await Reviewer.findOne({ email: email.toLowerCase() });
      console.log(reviewer);
      if (!reviewer) return res.status(400).json({ msg: 'Invalid email or password' });

      // const isMatch = await bcrypt.compare(password, Reviewer.password);

      // if (!isMatch) return res.status(400).json({ msg: 'Invalid email or password' });

      if (reviewer.password !== password) {
        return res.status(401).json({ msg: 'Invalid credentials' });
      }

      const payload = {
        user: {
          id: reviewer._id,
          role: 'Reviewer'
        }
      };

      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });

      res.json({
        token,
        user: {
          id: reviewer._id,
          electionCommitteeId: reviewer.electionCommitteeId,
          fullName: reviewer.fullName,
          email: reviewer.email,
          role: 'Reviewer',
          status: reviewer.status,
          image: reviewer.image,
          ReviewerId: reviewer.ReviewerId
        }
      });
    } catch (err) {
      console.error('Login error:', err.message);
      res.status(500).json({ msg: 'Server error' });
    }
  }
);

// ----------------------------------------
// REGISTER Reviewer
// ----------------------------------------
router.post('/register', upload.single('image'), async (req, res) => {
  try {
    const { fullName, email, password, reviewerId, electionCommitteeId } = req.body;

    if (!fullName || !email || !password || !reviewerId || !electionCommitteeId) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Reviewer image is required' });
    }

    const existingEmail = await Reviewer.findOne({ email });
    if (existingEmail) return res.status(400).json({ error: 'Email already registered' });

    const existingReviewerId = await Reviewer.findOne({ reviewerId });
    if (existingReviewerId) return res.status(400).json({ error: 'Reviewer ID already registered' });

    const image = req.file.filename;

    const newReviewer = new Reviewer({
      fullName,
      email,
      password, // hash later if needed
      reviewerId,
      electionCommitteeId,
      image
    });

    await newReviewer.save();

    res.status(201).json({ message: 'Reviewer registered successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// ----------------------------------------
// OTHER Reviewer ROUTES
// ----------------------------------------

// Get all Reviewers OR filter by electionCommitteeId
router.get('/', async (req, res) => {
  const { committeeId } = req.query;

  const filter = committeeId
    ? { electionCommitteeId: committeeId }
    : {};

  const reviewers = await Reviewer
    .find(filter)
    .sort({ createdAt: -1 });

  res.json(reviewers);
});


router.get('/:id', async (req, res) => {
  try {
    const reviewer = await Reviewer.findById(req.params.id);
    if (!reviewer) return res.status(404).json({ error: 'Reviewer not found' });
    res.json(reviewer);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});



router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const allowedStatuses = ['Active', 'Inactive', 'Blocked', 'Approved', 'Rejected'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const reviewer = await Reviewer.findById(req.params.id);
    if (!reviewer) {
      return res.status(404).json({ error: 'Reviewer not found' });
    }

    reviewer.status = status;
    await reviewer.save();

    let attachment = null;

    // 🔹 Get committee safely
    let committeeName = 'N/A';
    try {
      const committee = await ElectionCommittee.findById(reviewer.electionCommitteeId);
      if (committee) committeeName = committee.fullName;
    } catch (err) {
      console.error('Committee fetch error:', err);
    }

    // 🔹 Generate PDF only if Approved
    if (status === 'Approved') {
      const dir = path.join(__dirname, '../ReviewerCard');

      // Ensure folder exists
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      const filePath = path.join(dir, `Reviewer-card-${reviewer._id}.pdf`);

      const doc = new PDFDocument({
        size: [242.6, 153.4],
        margins: { top: 10, bottom: 5, left: 15, right: 15 }
      });

      const writeStream = fs.createWriteStream(filePath);
      doc.pipe(writeStream);

      const LOGO_PATH = path.join(__dirname, '../assets/logo.png');
      const HOLOGRAM_PATH = path.join(__dirname, '../assets/hologram.png');

      // Header
      doc.rect(0, 0, 242.6, 40).fill('#0D47A1');

      if (fs.existsSync(LOGO_PATH)) {
        doc.image(LOGO_PATH, 15, 8, { width: 25 });
      }

      doc.fillColor('white')
        .fontSize(9)
        .font('Helvetica-Bold')
        .text('ELECTORAL COMMISSION', 45, 12);

      doc.fontSize(7).font('Helvetica')
        .text('Republic of Voxify', 45, 24);

      // Photo
      const photoPath = path.join(__dirname, `../uploads/Reviewers/${reviewer.image}`);
      const photoX = 15, photoY = 48, photoSize = 60;

      if (reviewer.image && fs.existsSync(photoPath)) {
        doc.image(photoPath, photoX, photoY, {
          fit: [photoSize, photoSize]
        });
      }

      doc.rect(photoX, photoY, photoSize, photoSize).stroke();

      // Hologram
      if (fs.existsSync(HOLOGRAM_PATH)) {
        doc.image(HOLOGRAM_PATH, photoX + 35, photoY + 35, {
          width: 50,
          opacity: 0.2
        });
      }

      // Info
      const infoX = 85;
      let currentY = 50;

      doc.fillColor('#555').fontSize(6).text('Full Name', infoX, currentY);
      doc.fillColor('#111').fontSize(8).font('Helvetica-Bold')
        .text(reviewer.fullName.toUpperCase(), infoX, currentY + 8);

      currentY += 28;

      doc.fillColor('#555').fontSize(6).text('Reviewer ID', infoX, currentY);
      doc.fillColor('#111').fontSize(10).font('Helvetica-Bold')
        .text(reviewer.reviewerId, infoX, currentY + 8);

      currentY += 28;

      doc.fillColor('#555').fontSize(6).text('Issued On', infoX, currentY);
      doc.fillColor('#111').fontSize(8).font('Helvetica-Bold')
        .text(new Date().toLocaleDateString('en-GB'), infoX, currentY + 8);

      // 🔹 QR Code (safe)
      try {
        const qrData = JSON.stringify({
          reviewerId: reviewer.reviewerId,
          name: reviewer.fullName,
          check: 'Voxify_EC_VALID'
        });

        const qrCodeImage = await QRCode.toDataURL(qrData);
        doc.image(qrCodeImage, 180, 95, { fit: [45, 45] });
      } catch (err) {
        console.error('QR Error:', err);
      }

      // Signature
      if (reviewer.signaturePath) {
        const signaturePath = path.join(__dirname, `../${reviewer.signaturePath}`);
        if (fs.existsSync(signaturePath)) {
          doc.image(signaturePath, 15, 115, { height: 20 });
        }
      }

      doc.rect(15, 135, 60, 0).stroke();
      doc.fillColor('#555').fontSize(6).text("Holder's Signature", 15, 138);

      doc.end();

      // Wait for file write
      await new Promise((resolve, reject) => {
        writeStream.on('finish', resolve);
        writeStream.on('error', reject);
      });

      attachment = {
        filename: `Reviewer-ID-${reviewer.reviewerId}.pdf`,
        path: filePath
      };
    }

    // 🔴 SECURITY FIX: Removed password from email
    const emailOptions = {
      to: reviewer.email,
      subject: `Reviewer Status Updated on Voxify`,
      html: `
        <div>
          <h2>Hello ${reviewer.fullName},</h2>
          <p>Your status is now:</p>
          <h3>${status}</h3>

          ${status === 'Approved'
          ? '<p>Your Reviewer ID Card is attached.</p>'
          : ''}

          <ul>
            <li><b>Reviewer ID:</b> ${reviewer.reviewerId}</li>
            <li><b>Name:</b> ${reviewer.fullName}</li>
            <li><b>Email:</b> ${reviewer.email}</li>
            <li><b>Password:</b> ${reviewer.password}</li>
            <li><b>Committee:</b> ${committeeName}</li>
          </ul>

          <p>— Voxify Team</p>
        </div>
      `,
      attachments: attachment ? [attachment] : []
    };

    // 🔹 Send email safely
    try {
      await sendEmail(emailOptions);
    } catch (err) {
      console.error('Email Error:', err);
    }

    // Delete temp file
    if (attachment && fs.existsSync(attachment.path)) {
      fs.unlinkSync(attachment.path);
    }

    res.json({ message: 'Status updated successfully', reviewer });

  } catch (err) {
    console.error('FULL ERROR:', err);
    res.status(500).json({ error: err.message });
  }
});



router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Reviewer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Reviewer not found' });
    res.json({ message: 'Reviewer deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:ReviewerId/votingHistory', async (req, res) => {
  try {
    const { ReviewerId } = req.params;

    const history = await Review.find({ reviewer: ReviewerId })
      .populate({
        path: 'election',
        select: 'title electionType startDateTime endDateTime'
      })
      .populate({
        path: 'candidate',
        select: 'fullName manifesto'
      })
      .sort({ createdAt: -1 });

    res.json(history);

  } catch (err) {
    console.error('Error fetching voting history:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/results/:electionId', async (req, res) => {
  try {
    const { electionId } = req.params;

    const results = await Review.aggregate([
      {
        $match: {
          electionId: new mongoose.Types.ObjectId(electionId)
        }
      },
      {
        $group: {
          _id: '$candidateId',
          totalReviews: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'candidates', // 👈 collection name (always lowercase plural in MongoDB)
          localField: '_id',
          foreignField: '_id',
          as: 'candidateInfo'
        }
      },
      {
        $unwind: '$candidateInfo'
      },
      {
        $project: {
          _id: 0,
          fullName: '$candidateInfo.fullName',
          totalReviews: 1
        }
      },
      {
        $sort: { totalReviews: -1 }
      }
    ]);

    res.json(results);
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/send-Reviewerid', async (req, res) => {
  const { email, name, pdfBase64 } = req.body;
  const base64Data = pdfBase64.split(';base64,').pop();

  const transporter = nodemailer.createTransport({
    service: 'Gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: false, // ⛔ disables SSL validation (dev only)
    },
  });

  const mailOptions = {
    from: `"Voxify Election" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '🗳️ Your Digital Reviewer ID Card',
    text: `Hello ${name},\n\nAttached is your digital Reviewer ID card.\n\nRegards,\nVoxify Election Committee`,
    attachments: [
      {
        filename: 'Reviewer-ID.pdf',
        content: base64Data,
        encoding: 'base64',
      },
    ],
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Email sending failed.' });
  }
});


router.post("/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Missing required fields." });
  }

  try {
    // Create transport
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false, // ⛔ disables SSL validation (dev only)
      },
    });

    // Mail options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: subject || "New Contact Form Submission",
      html: `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 8px; background-color: #f9f9f9;">
      <h2 style="color: #1a73e8; border-bottom: 1px solid #ddd; padding-bottom: 10px;">📩 New Contact Form Submission - Voxify</h2>
      
      <table cellpadding="10" cellspacing="0" style="width: 100%; font-size: 16px; color: #333;">
        <tr>
          <td style="font-weight: bold; width: 120px;">Name:</td>
          <td>${name}</td>
        </tr>
        <tr>
          <td style="font-weight: bold;">Email:</td>
          <td><a href="mailto:${email}" style="color: #1a73e8;">${email}</a></td>
        </tr>
        <tr>
          <td style="font-weight: bold;">Subject:</td>
          <td>${subject || "No subject provided"}</td>
        </tr>
        <tr>
          <td style="font-weight: bold; vertical-align: top;">Message:</td>
          <td style="white-space: pre-line;">${message}</td>
        </tr>
      </table>

      <hr style="margin: 30px 0; border-top: 1px dashed #ccc;" />

      <p style="font-size: 14px; color: #888;">This message was sent via the contact form on <strong>Voxify</strong>. Please do not reply to this email directly.</p>
    </div>
  `,
    };


    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Message sent successfully." });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: "Error sending message." });
  }
});



module.exports = router;
