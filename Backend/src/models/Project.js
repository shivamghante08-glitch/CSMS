const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

  budget: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    default: "Ongoing",
  },

});

module.exports = mongoose.model(
  "Project",
  projectSchema
);