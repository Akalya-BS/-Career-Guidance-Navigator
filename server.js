import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./db.js";

// Routes
import authRouter from "./routes/auth.js";
import userRouter from "./routes/user.js";
import coursesRouter from "./routes/courses.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Middleware
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));

// Health
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/courses", coursesRouter);

// 404
app.use((req, res) => {
res.status(404).json({ error: "Not found" });
});

// Error handler
app.use((err, req, res, next) => {
console.error("Unhandled error:", err);
res.status(err.status || 500).json({ error: err.message || "Server error" });
});

// Start server after DB connects
connectDB(process.env.MONGO_URI)
.then(() => {
app.listen(PORT, () => {
console.log("API running on http://localhost:" + PORT);
});
})
.catch((err) => {
console.error("DB error:", err.message);
process.exit(1);
});