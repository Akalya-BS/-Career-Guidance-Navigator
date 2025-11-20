import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema(
{
title: { type: String, required: true, trim: true },
stage: { type: String, enum: ["10th", "12th", "diploma", "graduate"], index: true },
categorySlug: { type: String, index: true },
streamTags: [{ type: String, index: true }],

type: { type: String, enum: ["degree", "diploma", "iti", "cert"], index: true },

durationMonths: { type: Number, index: true },
costRange: { type: String, enum: ["free", "low", "medium", "high"], index: true },
providers: [{ type: String, index: true }],
recognition: [{ type: String, index: true }],
mode: { type: String, enum: ["offline", "online", "hybrid"], default: "offline", index: true },
difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "beginner", index: true },
locations: [{ type: String }],

outcomes: [{ type: String }],
eligibility: [{ type: String }],
entranceExams: [{ type: String }],

popularityScore: { type: Number, default: 50, index: true },
rating: { type: Number, default: 4.2, index: true },

tags: [{ type: String, index: true }],
searchableText: { type: String }, // precomputed: title + outcomes + tags
},
{ timestamps: true }
);

// Text search index
CourseSchema.index({ searchableText: "text", title: "text" });

// Compound indexes (no duplicates of field indexes above)
CourseSchema.index({ stage: 1, type: 1, costRange: 1 });
CourseSchema.index({ categorySlug: 1, type: 1 });

export default mongoose.model("Course", CourseSchema);