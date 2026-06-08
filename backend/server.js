const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors({ origin: "*" }));
app.use(express.json());

// Connect to MongoDB
console.log("ENV MONGO_URI:", process.env.MONGO_URI);
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/expense_tracker";
console.log("Connecting to:", MONGO_URI);
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected to expense_tracker"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ─── Expense Schema ──────────────────────────────────────────────────────────
const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0, "Amount must be positive"],
    },
    category: {
      type: String,
      enum: ["Food", "Travel", "Coffee", "Shopping", "Entertainment", "Other"],
      default: "Other",
    },
    note: {
      type: String,
      trim: true,
      default: "",
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Expense = mongoose.model("Expense", expenseSchema);

// ─── Routes ──────────────────────────────────────────────────────────────────

// GET all expenses (sorted newest first)
app.get("/api/expenses", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json({ success: true, count: expenses.length, data: expenses });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single expense
app.get("/api/expenses/:id", async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense)
      return res
        .status(404)
        .json({ success: false, message: "Expense not found" });
    res.json({ success: true, data: expense });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create expense
app.post("/api/expenses", async (req, res) => {
  try {
    const { title, amount, category, note, date } = req.body;
    const expense = await Expense.create({ title, amount, category, note, date });
    res.status(201).json({ success: true, data: expense });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE expense
app.delete("/api/expenses/:id", async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense)
      return res
        .status(404)
        .json({ success: false, message: "Expense not found" });
    res.json({ success: true, message: "Expense deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Health check
app.get("/", (req, res) => res.json({ message: "Expense Tracker API running 🚀" }));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));