const express = require("express");
const Portfolio = require("../models/Portfolio");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const portfolios = await Portfolio.find().sort({ createdAt: -1 });
    res.json(portfolios);
  } catch (err) {
    console.error("Error fetching portfolios:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }
    res.json(portfolio);
  } catch (err) {
    console.error("Error fetching portfolio:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/", async (req, res) => {
  try {
    const portfolio = new Portfolio(req.body);
    const saved = await portfolio.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating portfolio:", err);
    res.status(400).json({ message: "Invalid data", error: err.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const updated = await Portfolio.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: "Portfolio not found" });
    }
    res.json(updated);
  } catch (err) {
    console.error("Error updating portfolio:", err);
    res.status(400).json({ message: "Invalid data", error: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Portfolio.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Portfolio not found" });
    }
    res.json({ message: "Portfolio deleted" });
  } catch (err) {
    console.error("Error deleting portfolio:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
