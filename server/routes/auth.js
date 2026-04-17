// backend/routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // Import jsonwebtoken
const { check, validationResult } = require('express-validator');
const ElectionCommittee = require('../models/ElectionCommittee'); // Assuming your User model is in ../models/User
const registerValidator = require('../validators/registerValidator'); // Your existing validator
const Reviewer = require('../models/Reviewer');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'yourfallbacksecretkey123!@#'; 

// --- Existing Registration Route ---
router.post('/register', registerValidator, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { fullName, email, password, role } = req.body;

  try {
    let userExists = await ElectionCommittee.findOne({ email: email.toLowerCase() });
    if (userExists) return res.status(400).json({ msg: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new ElectionCommittee({
      fullName,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
    });

    await newUser.save();

    res.status(201).json({ msg: 'Registration successful' });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ msg: 'Server error, please try again later' });
  }
});


// --- NEW: Login Route ---
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      let user = await ElectionCommittee.findOne({ email: email.toLowerCase() });

      if (!user) {
        return res.status(400).json({ errors: [{ msg: 'Invalid credentials' }] });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ errors: [{ msg: 'Invalid credentials' }] });
      }

      // User matched, create JWT payload
      const payload = {
        user: {
          id: user.id,
          role: user.role,
          fullName: user.fullName,
          email: user.email
        },
      };

      jwt.sign(
        payload,
        JWT_SECRET,
        { expiresIn: '5h' }, // Token expires in 5 hours (adjust as needed)
        (err, token) => {
          if (err) throw err;
          res.json({
            token,
            user: { // Send back some user info (excluding password)
              id: user.id,
              fullName: user.fullName,
              email: user.email,
              role: user.role,
            },
          });
        }
      );
    } catch (err) {
      console.error('Login error:', err.message);
      res.status(500).json({ msg: 'Server error, please try again later' });
    }
  }
);


// Get Dashboard data :-

router.get("/getDashboardData/:id",async(req,res)=>{
  let user = await ElectionCommittee.findOne({ _id: req.params.id });
  res.json(user);
})
router.get("/getReviewerProfile/:id",async(req,res)=>{
  let user = await Reviewer.findOne({ _id: req.params.id });
  res.json(user);
})

module.exports = router;