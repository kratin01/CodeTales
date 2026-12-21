// Run only for the production release of this collection. No writes during
// previews, local development, or normal API requests.
import mongoose from "mongoose";
import connectDB from "../configs/db.js";
import Blog from "../models/Blog.js";
import posts from "./tech-lifestyle.js";

async function publish() {
  const now = Date.now();
  const entries = posts.map(({ _id, ...post }, index) => {
    const createdAt = new Date(now - index * 1000);
    return new Blog({ _id, ...post, isPublished: true, createdAt, updatedAt: createdAt });
  });
  await Promise.all(entries.map(entry => entry.validate()));
  await connectDB();
  // A retried build cannot overwrite or republish an existing post.
  const result = await Blog.bulkWrite(entries.map(entry => ({
    updateOne: {
      filter: { _id: entry._id },
      update: { $setOnInsert: entry.toObject() },
      timestamps: false,
      upsert: true,
    },
  })), { timestamps: false });
  console.log("CodeTales articles added", result.upsertedCount);
}

if (process.env.VERCEL_ENV === "production") {
  try {
    await publish();
  } catch {
    console.error("Could not publish the six CodeTales articles");
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
