const express = require("express");

const Worker = require("../models/Worker");

const router = express.Router();

router.get("/stats", async (req, res) => {

  try {

    const totalWorkers = await Worker.countDocuments();

    res.json({

      totalWorkers,

      projects: 15,

      inventory: 900,

      safetyReports: 30,

    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;