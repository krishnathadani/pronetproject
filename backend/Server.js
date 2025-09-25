import dotenv from "dotenv";
dotenv.config();   // load .env before anything else

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

// 🔎 Root route just to check server
app.get("/", (req, res) => {
  res.send("🚀 Backend is running...");
});

const start = async () => {
  try {
    // Check if MONGO_URI exists in .env
    if (!process.env.MONGO_URI) {
      throw new Error("❌ MONGO_URI is missing in .env file");
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connected successfully");

    // Start server
    const PORT = process.env.PORT || 9090;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Error starting the app:", err.message);
    process.exit(1); // Stop the process if error
  }
};

start();

