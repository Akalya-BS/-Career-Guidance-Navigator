import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import connectDB from "../src/db.js";
import Course from "../src/models/Course.js";

dotenv.config();

// __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Resolve data folder regardless of where you run node
const dataRoot = path.join(__dirname, "..", "data");

function toSearchable(item) {
const parts = [];
if (item.title) parts.push(item.title);
if (item.stage) parts.push(item.stage);
if (item.type) parts.push(item.type);
if (item.categorySlug) parts.push(item.categorySlug);
if (Array.isArray(item.outcomes)) parts.push(item.outcomes.join(" "));
if (Array.isArray(item.tags)) parts.push(item.tags.join(" "));
return parts.join(" ").trim();
}

async function loadFile(fp) {
const raw = fs.readFileSync(fp, "utf-8");
const arr = JSON.parse(raw);
return arr.map((c) => ({ ...c, searchableText: toSearchable(c) }));
}

async function run() {
await connectDB(process.env.MONGO_URI);

const files = [
path.join(dataRoot, "10th.courses.json"),
path.join(dataRoot, "12th.courses.json"),
path.join(dataRoot, "diploma.courses.json"),
path.join(dataRoot, "graduate.courses.json"),
];

let all = [];
for (const f of files) {
if (!fs.existsSync(f)) {
console.log("Missing file:", f);
continue;
}
const items = await loadFile(f);
all = all.concat(items);
console.log("Loaded", items.length, "from", path.basename(f));
}

console.log("Deleting old courses…");
await Course.deleteMany({});

console.log("Inserting", all.length, "courses…");
await Course.insertMany(all);

// Optional: indexes
await Course.collection.createIndex({ searchableText: "text", title: "text" });
await Course.collection.createIndex({ stage: 1, type: 1, costRange: 1 });
await Course.collection.createIndex({ durationMonths: 1 });

console.log("Done seeding");
await mongoose.disconnect();
process.exit(0);
}

run().catch((e) => {
console.error(e);
process.exit(1);
});