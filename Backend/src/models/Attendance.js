const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({

  workerName: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    required: true,
  },

  date: {
    type: Date,
    default: Date.now,
  },

});

module.exports = mongoose.model(
  "Attendance",
  attendanceSchema
);