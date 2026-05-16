const express = require("express");

const Task = require("../models/Task");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    const tasks = await Task.find();

    res.json(tasks);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.post("/add", async (req, res) => {

  try {

    const newTask = new Task(req.body);

    await newTask.save();

    res.json({
      message: "Task added",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;