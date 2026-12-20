import mongoose from "mongoose";

let pending;
export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required");
  pending ??= mongoose.connect(process.env.MONGODB_URI, {
    dbName: process.env.MONGODB_DB || "CodeTales",
    serverSelectionTimeoutMS: 8000
  }).finally(() => { pending = undefined; });
  return pending;
}
