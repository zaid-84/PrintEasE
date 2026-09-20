const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET all shops (workers)
router.get("/", async (req, res) => {
  try {
    const shops = await User.find({ role: "worker" });
    res.json(shops);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch shops" });
  }
});

module.exports = router;