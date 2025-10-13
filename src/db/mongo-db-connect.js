// src/config/db.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import { createAdmin } from "../seedData/createAdmin.js";

dotenv.config();

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI missing in .env");

  try {
    await mongoose.connect(uri, { family: 4 });
    console.log("MongoDB connected");

    // optional: seed admin
    try {
      await createAdmin();
      console.log(" Seeded admin (if not exists)");
    } catch (e) {
      console.warn(" Seed skipped:", e?.message || e);
    }
  } catch (err) {
    console.error("Mongo connect error:", err.message);
    throw err;
  }
};
