
const express = require("express");
const { rateLimit } = require("express-rate-limit");
const Review = require("../models/Review");

const router = express.Router();

const reviewSubmitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many review submissions. Please try again later.",
  },
});

// Submit customer review
router.post("/", reviewSubmitLimiter, async (req, res) => {
  try {
    const { name, topic, rating, message } = req.body;

    if (
      typeof name !== "string" ||
      typeof topic !== "string" ||
      !["Hotel", "Website", "Both"].includes(topic) ||
      !Number.isInteger(Number(rating)) ||
      ![1, 2, 3, 4, 5].includes(Number(rating)) ||
      typeof message !== "string" ||
      !name.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid review details.",
      });
    }

    const review = await Review.create({
      name: name.trim(),
      topic,
      rating: Number(rating),
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Thankyou for sharing your feedbaack",
      reviewId: review._id,
    });
  } catch (error) {
    console.error("Review submission error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your review.",
    });
  }
});

// Get approved reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find({ status: "approved" })
      .select("name topic rating message createdAt")
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Review retrieval error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve reviews.",
    });
  }
});

module.exports = router;
