const express = require("express");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const { rateLimit } = require("express-rate-limit");
const mongoose = require("mongoose");
const Review = require("../models/Review");

const router = express.Router();

const sessions = new Map();
const SESSION_COOKIE = "kf_admin_session";
const SESSION_DURATION = 8 * 60 * 60 * 1000;

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

function getCookie(req, name) {
  const cookies = req.headers.cookie || "";

  const cookie = cookies
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.substring(name.length + 1)) : null;
}

function setSessionCookie(res, token) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=28800${secure}`
  );
}

function clearSessionCookie(res) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}`
  );
}

function requireAdmin(req, res, next) {
  const token = getCookie(req, SESSION_COOKIE);
  const session = token ? sessions.get(token) : null;

  if (!session || session.expiresAt < Date.now()) {
    if (token) sessions.delete(token);

    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  session.expiresAt = Date.now() + SESSION_DURATION;
  next();
}

// Admin login
router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD_HASH
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid login details.",
      });
    }

    const emailMatches =
      email.trim().toLowerCase() ===
      process.env.ADMIN_EMAIL.trim().toLowerCase();

    const passwordMatches = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );

    if (!emailMatches || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = crypto.randomBytes(32).toString("hex");

    sessions.set(token, {
      expiresAt: Date.now() + SESSION_DURATION,
    });

    setSessionCookie(res, token);

    return res.json({
      success: true,
      message: "Login successful.",
    });
  } catch (error) {
    console.error("Admin login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to log in.",
    });
  }
});

// Check current admin session
router.get("/session", requireAdmin, (req, res) => {
  res.json({
    success: true,
    authenticated: true,
  });
});

// Admin logout
router.post("/logout", (req, res) => {
  const token = getCookie(req, SESSION_COOKIE);

  if (token) sessions.delete(token);

  clearSessionCookie(res);

  res.json({
    success: true,
    message: "Logged out.",
  });
});

// Get reviews for owner dashboard
router.get("/reviews", requireAdmin, async (req, res) => {
  try {
    const allowedStatuses = ["pending", "approved", "rejected"];
    const status = req.query.status || "pending";

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review status.",
      });
    }

    const reviews = await Review.find({ status })
      .select("name topic rating message status createdAt")
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    res.json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Admin review retrieval error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve reviews.",
    });
  }
});

// Approve or reject a review
router.patch("/reviews/:id/status", requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review ID.",
      });
    }

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid review status.",
      });
    }

    const review = await Review.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found.",
      });
    }

    res.json({
      success: true,
      message: "Review updated.",
    });
  } catch (error) {
    console.error("Review status update error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update review.",
    });
  }
});

module.exports = router;