import { Router } from "express";
import Course from "../models/Course.js";

const router = Router();

// Helpers
const listFrom = (q, key) =>
(q[key] ? String(q[key]).split(",").map(s => s.trim()).filter(Boolean) : []);

function buildMatch(q) {
const m = {};

// Stage and category
if (q.stage) m.stage = q.stage; // "10th" | "12th" | "diploma" | "graduate"
if (q.category) m.categorySlug = q.category; // e.g., "after-12th-pcm"

// Multi-selects
const types = listFrom(q, "types"); if (types.length) m.type = { $in: types };
const costs = listFrom(q, "costs"); if (costs.length) m.costRange = { $in: costs };
const providers = listFrom(q, "providers"); if (providers.length) m.providers = { $in: providers };
const recogs = listFrom(q, "recognition"); if (recogs.length) m.recognition = { $in: recogs };
const modes = listFrom(q, "modes"); if (modes.length) m.mode = { $in: modes };
const diffs = listFrom(q, "difficulty"); if (diffs.length) m.difficulty = { $in: diffs };
const elig = listFrom(q, "eligibility"); if (elig.length) m.eligibility = { $in: elig };
const tags = listFrom(q, "tags"); if (tags.length) m.tags = { $in: tags };
const locs = listFrom(q, "location"); if (locs.length) m.locations = { $in: locs };
const streams = listFrom(q, "streamTags"); if (streams.length) m.streamTags = { $in: streams };

// Duration range
const min = q.durationMin ? Number(q.durationMin) : undefined;
const max = q.durationMax ? Number(q.durationMax) : undefined;
if (min != null || max != null) {
m.durationMonths = {};
if (min != null && !Number.isNaN(min)) m.durationMonths.$gte = min;
if (max != null && !Number.isNaN(max)) m.durationMonths.$lte = max;
}

// Text search
if (q.q) m.$text = { $search: String(q.q) };

return m;
}

const sortMap = {
popularity: { popularityScore: -1 },
rating: { rating: -1 },
durationAsc: { durationMonths: 1 },
durationDesc: { durationMonths: -1 },
newest: { _id: -1 },
};
const getSort = (s) => sortMap[s] || sortMap.popularity;

// Simple list with basic filters (no facets) if you need it
router.get("/", async (req, res) => {
try {
const page = Math.max(1, Number(req.query.page || 1));
const limit = Math.min(60, Math.max(1, Number(req.query.limit || 24)));
const skip = (page - 1) * limit;

const match = buildMatch(req.query);
const sort = getSort(req.query.sort);

const [items, total] = await Promise.all([
  Course.find(match).sort(sort).skip(skip).limit(limit).lean(),
  Course.countDocuments(match),
]);

res.json({ items, total, page, pages: Math.ceil(total / limit) });
} catch (e) {
console.error("GET /api/courses error:", e);
res.status(500).json({ error: "Server error" });
}
});

// Faceted search with pagination
router.get("/search", async (req, res) => {
try {
const page = Math.max(1, Number(req.query.page || 1));
const limit = Math.min(60, Math.max(1, Number(req.query.limit || 24)));
const skip = (page - 1) * limit;

const match = buildMatch(req.query);
const sort = getSort(req.query.sort);

const pipeline = [
  { $match: match },
  {
    $facet: {
      items: [{ $sort: sort }, { $skip: skip }, { $limit: limit }],
      total: [{ $count: "count" }],
      providers: [
        { $unwind: "$providers" },
        { $group: { _id: "$providers", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 25 },
      ],
      type: [{ $group: { _id: "$type", count: { $sum: 1 } } }],
      costRange: [{ $group: { _id: "$costRange", count: { $sum: 1 } } }],
      recognition: [
        { $unwind: "$recognition" },
        { $group: { _id: "$recognition", count: { $sum: 1 } } },
      ],
      difficulty: [{ $group: { _id: "$difficulty", count: { $sum: 1 } } }],
      modes: [{ $group: { _id: "$mode", count: { $sum: 1 } } }],
    },
  },
];

const [result] = await Course.aggregate(pipeline);
const total = result.total[0]?.count || 0;

res.json({
  items: result.items,
  total,
  page,
  pages: Math.ceil(total / limit),
  facets: {
    providers: result.providers,
    type: result.type,
    costRange: result.costRange,
    recognition: result.recognition,
    difficulty: result.difficulty,
    modes: result.modes,
  },
});
} catch (e) {
console.error("GET /api/courses/search error:", e);
res.status(500).json({ error: "Server error" });
}
});

// Stage shortcut: /api/courses/stage/10th?page=1&limit=24
router.get("/stage/:stage", async (req, res) => {
try {
const { stage } = req.params;
const page = Math.max(1, Number(req.query.page || 1));
const limit = Math.min(60, Math.max(1, Number(req.query.limit || 24)));
const skip = (page - 1) * limit;

const match = { stage };
const [items, total] = await Promise.all([
  Course.find(match).sort({ popularityScore: -1 }).skip(skip).limit(limit).lean(),
  Course.countDocuments(match),
]);

res.json({ items, total, page, pages: Math.ceil(total / limit) });
} catch (e) {
console.error("GET /api/courses/stage/:stage error:", e);
res.status(500).json({ error: "Server error" });
}
});

// Course detail
router.get("/:id", async (req, res) => {
try {
const item = await Course.findById(req.params.id).lean();
if (!item) return res.status(404).json({ error: "Not found" });
res.json(item);
} catch (e) {
console.error("GET /api/courses/:id error:", e);
res.status(500).json({ error: "Server error" });
}
});

// Dev-only bulk insert (optional; use for quick imports)
// POST /api/courses/bulk body: [{...}, {...}]
router.post("/bulk", async (req, res) => {
try {
const payload = Array.isArray(req.body) ? req.body : [];
if (!payload.length) return res.status(400).json({ error: "Array of courses required" });
const docs = await Course.insertMany(payload);
res.json({ inserted: docs.length });
} catch (e) {
console.error("POST /api/courses/bulk error:", e);
res.status(500).json({ error: "Server error" });
}
});

export default router;