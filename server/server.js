const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB LOCAL connection
mongoose.connect("mongodb://127.0.0.1:27017/apptech")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// Schema
const feedbackSchema = new mongoose.Schema({
  studentName: String,
  course: String,
  rating: Number,
  comments: String
});

// Model
const Feedback = mongoose.model("Feedback", feedbackSchema, "feedback");

// Route
app.post("/feedback", async (req, res) => {
  try {
    console.log("RECEIVED:", req.body);

    const saved = await Feedback.create(req.body);

    console.log("SAVED TO DB:", saved);

    res.json({ message: "Feedback submitted successfully", saved });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});