import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = express.Router();

function signToken(id) {
return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

// POST /api/auth/register
router.post("/register", async (req, res) => {
try {
const name = req.body.name || "";
const email = (req.body.email || "").toLowerCase().trim();
const password = req.body.password || "";
const stage = req.body.stage || "";

if (!email || !password) {
  return res.status(400).json({ error: "Email and password required" });
}

const existing = await User.findOne({ email }).lean();
if (existing) return res.status(409).json({ error: "Email already in use" });

const hash = await bcrypt.hash(password, 10);
const user = await User.create({
  name,
  email,
  passwordHash: hash,
  stage,
});

const token = signToken(user._id.toString());
res.json({
  token,
  user: { id: user._id, name: user.name, email: user.email, stage: user.stage, interests: user.interests, avatar: user.avatar },
});
} catch (e) {
res.status(500).json({ error: e.message || "Server error" });
}
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
try {
const email = (req.body.email || "").toLowerCase().trim();
const password = req.body.password || "";
const user = await User.findOne({ email });

if (!user) return res.status(401).json({ error: "Invalid credentials" });
const ok = await bcrypt.compare(password, user.passwordHash);
if (!ok) return res.status(401).json({ error: "Invalid credentials" });

const token = signToken(user._id.toString());
res.json({
  token,
  user: { id: user._id, name: user.name, email: user.email, stage: user.stage, interests: user.interests, avatar: user.avatar },
});
} catch (e) {
res.status(500).json({ error: e.message || "Server error" });
}
});

// GET /api/auth/me
router.get("/me", auth, async (req, res) => {
try {
const u = await User.findById(req.userId).lean();
if (!u) return res.status(404).json({ error: "Not found" });
res.json({
id: u._id,
name: u.name,
email: u.email,
stage: u.stage,
interests: u.interests,
avatar: u.avatar,
});
} catch (e) {
res.status(500).json({ error: e.message || "Server error" });
}
});

export default router;