// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.

// routes/charts.js
const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/jwtAuth");
const ChartData = require("../models/ChartData");

// GET charts by key (summary or reports)
router.get("/:id", authenticateToken, async (req, res) => {
  try {
    // FIX 1: Use req.params.id to fetch the correct chart (summary or reports)
    const chartKey = req.params.id;
    const chart = await ChartData.findOne({ key: chartKey }); 

    if (!chart) {
      // It's possible the data was fetched but has no data array
      return res.status(404).json({ message: "Chart data not found for key: " + chartKey });
    }

    // FIX 2: Return the data array directly, along with title/source
    // The frontend Recharts components are expecting this array structure.
    return res.json({
      title: chart.title,
      data: chart.data,  // <-- This is the array of {name, value} objects!
      source: chart.source,
    });
  } catch (err) {
    console.error(`Error fetching chart (${req.params.id}):`, err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;