const express = require("express");
const Worker = require("../models/Worker");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    const workers = await Worker.find();

    res.json(workers);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.post("/add", async (req, res) => {

  try {

    const { name, role, salary, status } = req.body;

    const newWorker = new Worker({
      name,
      role,
      salary,
      status,
    });

    await newWorker.save();

    res.json({
      message: "Worker added successfully!",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.put("/:id", async (req, res) => {

  try {

    await Worker.findByIdAndUpdate(
      req.params.id,
      req.body
    );

    res.json({
      message: "Worker updated successfully",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.delete("/:id", async (req, res) => {

  try {

    await Worker.findByIdAndDelete(req.params.id);

    res.json({
      message: "Worker deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;