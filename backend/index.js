import express from "express";
import mongoose from "mongoose";

const app = express();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error", err));

app.get("/", (req, res) => {
  res.send("TravelMemory Backend is running 🚀");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
