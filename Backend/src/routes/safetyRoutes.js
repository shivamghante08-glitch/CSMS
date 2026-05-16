const express = require("express");

const router = express.Router();

let reports = [];

router.get("/", async (req, res) => {

  res.json(reports);

});

router.post("/add", async (req, res) => {

  reports.push({
    _id: Date.now().toString(),
    ...req.body,
  });

  res.json({
    message: "Safety report added",
  });

});

module.exports = router;