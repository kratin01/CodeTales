import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import adminRouter from "./routes/adminRoutes.js";
import blogRouter from "./routes/blogRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Middleware to connect to DB on each API request
// This will use the cached connection from db.js
app.use("/api", async (req, res, next) => {
  try { await connectDB(); next(); }
  catch { res.status(503).json({ success: false, message: "Database unavailable" }); }
});


// Routes
app.use("/api/admin", adminRouter);
app.use("/api/blog", blogRouter);

app.get("/", (req, res) => {
  res.send("App is running...");
});


if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, process.env.HOST || "0.0.0.0", () => {
    console.log(`Server is running locally on port ${PORT}`);
  });
}

export default app;
