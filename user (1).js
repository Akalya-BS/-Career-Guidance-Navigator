import express from "express";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// GET /api/user/profile
router.get("/profile", auth, async (req, res) => {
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
res.status(500).json({ error: e.message });
}
});

// PUT /api/user/profile
router.put("/profile", auth, async (req, res) => {
try {
const patch = {
name: req.body.name || "",
stage: req.body.stage || "",
interests: req.body.interests || "",
};
if (typeof req.body.avatar === "string") patch.avatar = req.body.avatar;

await User.updateOne({ _id: req.userId }, { $set: patch });
const u = await User.findById(req.userId).lean();
res.json({
  id: u._id, name: u.name, email: u.email, stage: u.stage, interests: u.interests, avatar: u.avatar,
});
} catch (e) {
res.status(500).json({ error: e.message });
}
});

// ------- Likes -------
// GET
router.get("/likes", auth, async (req, res) => {
try {
const u = await User.findById(req.userId, { likes: 1 }).lean();
res.json(u && u.likes ? u.likes : []);
} catch (e) { res.status(500).json({ error: e.message }); }
});

// POST toggle add
router.post("/likes", auth, async (req, res) => {
try {
const body = req.body || {};
const courseId = body.courseId || "";
if (!courseId) return res.status(400).json({ error: "courseId required" });

const u = await User.findById(req.userId);
if (!u) return res.status(404).json({ error: "Not found" });

const exists = u.likes.findIndex(x => x.courseId === courseId);
if (exists >= 0) {
  u.likes.splice(exists, 1);
} else {
  u.likes.push({
    courseId,
    title: body.title || "",
    type: body.type || "",
    durationMonths: body.durationMonths || null,
  });
}
await u.save();
res.json(u.likes);
} catch (e) {
res.status(500).json({ error: e.message });
}
});

// DELETE by courseId
router.delete("/likes/:courseId", auth, async (req, res) => {
try {
const u = await User.findById(req.userId);
if (!u) return res.status(404).json({ error: "Not found" });
u.likes = u.likes.filter(x => x.courseId !== req.params.courseId);
await u.save();
res.json(u.likes);
} catch (e) { res.status(500).json({ error: e.message }); }
});

// ------- Saves -------
router.get("/saves", auth, async (req, res) => {
try {
const u = await User.findById(req.userId, { saves: 1 }).lean();
res.json(u && u.saves ? u.saves : []);
} catch (e) { res.status(500).json({ error: e.message }); }
});

router.post("/saves", auth, async (req, res) => {
try {
const body = req.body || {};
const courseId = body.courseId || "";
if (!courseId) return res.status(400).json({ error: "courseId required" });

const u = await User.findById(req.userId);
if (!u) return res.status(404).json({ error: "Not found" });

const exists = u.saves.findIndex(x => x.courseId === courseId);
if (exists >= 0) {
  u.saves.splice(exists, 1);
} else {
  u.saves.push({
    courseId,
    title: body.title || "",
    type: body.type || "",
    durationMonths: body.durationMonths || null,
  });
}
await u.save();
res.json(u.saves);
} catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete("/saves/:courseId", auth, async (req, res) => {
try {
const u = await User.findById(req.userId);
if (!u) return res.status(404).json({ error: "Not found" });
u.saves = u.saves.filter(x => x.courseId !== req.params.courseId);
await u.save();
res.json(u.saves);
} catch (e) { res.status(500).json({ error: e.message }); }
});

// ------- Shares -------
router.get("/shares", auth, async (req, res) => {
try {
const u = await User.findById(req.userId, { shares: 1 }).lean();
res.json(u && u.shares ? u.shares : []);
} catch (e) { res.status(500).json({ error: e.message }); }
});

router.post("/shares", auth, async (req, res) => {
try {
const body = req.body || {};
const courseId = body.courseId || "";
const url = body.url || "";
const title = body.title || "";
if (!courseId) return res.status(400).json({ error: "courseId required" });
const u = await User.findById(req.userId);
if (!u) return res.status(404).json({ error: "Not found" });
u.shares.push({ courseId, title, url, date: new Date() });
await u.save();
res.json(u.shares);
} catch (e) { res.status(500).json({ error: e.message }); }
});

// ------- Path -------
router.get("/path", auth, async (req, res) => {
try {
const u = await User.findById(req.userId, { path: 1 }).lean();
res.json(u && u.path ? u.path : []);
} catch (e) { res.status(500).json({ error: e.message }); }
});

router.post("/path", auth, async (req, res) => {
try {
const body = req.body || {};
const courseId = body.courseId || "";
if (!courseId) return res.status(400).json({ error: "courseId required" });

const u = await User.findById(req.userId);
if (!u) return res.status(404).json({ error: "Not found" });

u.path.push({
  courseId,
  title: body.title || "",
  type: body.type || "",
  durationMonths: body.durationMonths || null,
  done: false,
});
await u.save();
res.json(u.path);
} catch (e) { res.status(500).json({ error: e.message }); }
});

router.patch("/path/:itemId", auth, async (req, res) => {
try {
const done = !!req.body.done;
const u = await User.findOneAndUpdate(
{ _id: req.userId, "path._id": req.params.itemId },
{ set: { "path..done": done } },
{ new: true }
);
if (!u) return res.status(404).json({ error: "Not found" });
res.json(u.path);
} catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete("/path/:itemId", auth, async (req, res) => {
try {
const u = await User.findById(req.userId);
if (!u) return res.status(404).json({ error: "Not found" });
u.path = u.path.filter(function (p) { return String(p._id) !== String(req.params.itemId); });
await u.save();
res.json(u.path);
} catch (e) { res.status(500).json({ error: e.message }); }
});

router.delete("/path", auth, async (req, res) => {
try {
await User.updateOne({ _id: req.userId }, { $set: { path: [] } });
res.json([]);
} catch (e) { res.status(500).json({ error: e.message }); }
});

export default router;