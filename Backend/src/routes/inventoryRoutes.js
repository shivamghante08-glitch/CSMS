const express = require("express");

const Inventory = require("../models/Inventory");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    const items = await Inventory.find();

    res.json(items);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.post("/add", async (req, res) => {

  try {

    const newItem = new Inventory(req.body);

    await newItem.save();

    res.json({
      message: "Inventory item added",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

router.delete("/:id", async (req, res) => {

  try {

    await Inventory.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Item deleted",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;