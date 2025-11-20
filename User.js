import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema(
{
courseId: { type: String },
title: { type: String },
type: { type: String },
durationMonths: { type: Number },
addedAt: { type: Date, default: Date.now },
},
{ _id: false }
);

const PathItemSchema = new mongoose.Schema(
{
courseId: { type: String },
title: { type: String },
type: { type: String },
durationMonths: { type: Number },
done: { type: Boolean, default: false },
},
{ timestamps: true }
); // This will have its own _id for PATCH/DELETE

const ShareSchema = new mongoose.Schema(
{
courseId: { type: String },
title: { type: String },
url: { type: String },
date: { type: Date, default: Date.now },
},
{ _id: false }
);

const UserSchema = new mongoose.Schema(
{
name: { type: String, default: "" },
email: { type: String, unique: true, index: true, required: true },
passwordHash: { type: String, required: true },
stage: { type: String, default: "" },
interests: { type: String, default: "" },
avatar: { type: String, default: "" },

likes: [ItemSchema],
saves: [ItemSchema],
shares: [ShareSchema],
path: [PathItemSchema],
},
{ timestamps: true }
);

export default mongoose.model("User", UserSchema);