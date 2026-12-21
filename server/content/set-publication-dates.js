// One-time release. Match the six imported stories only, leaving the creation
// timestamp, publication status and story content untouched.
import mongoose from "mongoose";
import connectDB from "../configs/db.js";
import Blog from "../models/Blog.js";
import stories from "./tech-lifestyle.js";

if (process.env.VERCEL_ENV === "production") {
  try {
    await connectDB();
    const operations = stories.map(({ _id, publishedAt }) => ({
      updateOne: {
        filter: { _id, publishedAt: { $exists: false } },
        update: { $set: { publishedAt: new Date(publishedAt) } },
        timestamps: false,
      },
    }));
    await Blog.bulkWrite(operations, { timestamps: false });
  } catch {
    console.error("Unable to set publication dates.");
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
