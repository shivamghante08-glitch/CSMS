const mongoose = require("mongoose");

const workerSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    required: true,
  },

  salary: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    default: "Active",
  },

});

module.exports = mongoose.model("Worker", workerSchema);