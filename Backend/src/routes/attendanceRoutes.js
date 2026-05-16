const express = require("express");

const Attendance = require("../models/Attendance");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    const records = await Attendance.find();

    res.json(records);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.post("/add", async (req, res) => {

  try {

    const newRecord = new Attendance(req.body);

    await newRecord.save();

    res.json({
      message: "Attendance added",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;