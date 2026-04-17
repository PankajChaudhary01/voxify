const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const mongoose=require("mongoose");
// GET: All reviews (with optional filters)
router.get('/', async (req, res) => {
  try {
    const { electionId, candidateId } = req.query;

    let filter = {};

    if (electionId) filter.election = electionId;
    if (candidateId) filter.candidate = candidateId;

    const reviews = await Review.find(filter)
      .populate('reviewer', 'fullName email')
      .populate('candidate', 'fullName')
      .populate('election', 'title')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

router.get('/ai-analytics', async (req, res) => {
  try {
    const { electionId } = req.query;

    let matchStage = {};

    if (electionId && mongoose.Types.ObjectId.isValid(electionId)) {
      matchStage.election = new mongoose.Types.ObjectId(electionId);
    }

    const analytics = await Review.aggregate([
      { $match: matchStage },

      {
        $group: {
          _id: "$candidate",
          avgScore: { $avg: "$aiScore" },
          totalReviews: { $sum: 1 }
        }
      },

      {
        $lookup: {
          from: "candidates",
          localField: "_id",
          foreignField: "_id",
          as: "candidateDetails"
        }
      },

      { $unwind: "$candidateDetails" },

      {
        $project: {
          candidateId: "$_id",
          name: "$candidateDetails.fullName",
          avgScore: { $round: ["$avgScore", 2] },
          totalReviews: 1
        }
      },

      { $sort: { avgScore: -1 } }
    ]);

    console.log("Analytics:", analytics);

    res.json(analytics); 

  } catch (err) {
    console.error("Analytics Error:", err);
    res.status(500).json({ error: 'Failed to generate analytics' });
  }
});
module.exports = router;

// get id from url and fetch data from id :-   const fetchAnalytics = async () => {
//     try {
//       const res = await axios.get('https://voxify-ia09.onrender.com/api/review/ai-analytics');
//       setData(res.data);
//     } catch (err) {
//       console.error("Failed to load analytics");
//     } finally {
//       setLoading(false);
//     }
//   };,
// router.get('/ai-analytics', async (req, res) => {
//   try {
//     const { electionId } = req.query;

//     let matchStage = {};
//     if (electionId) {
//       matchStage.election = new require('mongoose').Types.ObjectId(electionId);
//     }

//     const analytics = await Review.aggregate([
//       { $match: matchStage },

//       {
//         $group: {
//           _id: "$candidate",
//           avgScore: { $avg: "$aiScore" },
//           totalReviews: { $sum: 1 }
//         }
//       },

//       {
//         $lookup: {
//           from: "candidates",
//           localField: "_id",
//           foreignField: "_id",
//           as: "candidateDetails"
//         }
//       },

//       { $unwind: "$candidateDetails" },

//       {
//         $project: {
//           candidateId: "$_id",
//           name: "$candidateDetails.fullName",
//           avgScore: { $round: ["$avgScore", 2] },
//           totalReviews: 1
//         }
//       },

//       { $sort: { avgScore: -1 } } // 🔥 ranking
//     ]);

//     res.json(analytics);

//   } catch (err) {
//     console.error("Analytics Error:", err);
//     res.status(500).json({ error: 'Failed to generate analytics' });
//   }
// });
 