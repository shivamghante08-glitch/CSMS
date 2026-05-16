const express = require("express");

const Project = require("../models/Project");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    const projects = await Project.find();

    res.json(projects);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.post("/add", async (req, res) => {

  try {

    const newProject = new Project(req.body);

    await newProject.save();

    res.json({
      message: "Project added successfully",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.put("/:id", async (req, res) => {

  try {

    await Project.findByIdAndUpdate(
      req.params.id,
      req.body
    );

    res.json({
      message: "Project updated successfully",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.delete("/:id", async (req, res) => {

  try {

    await Project.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Project deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;