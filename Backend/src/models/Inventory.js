const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({

  material: {
    type: String,
    required: true,
  },

  quantity: {
    type: Number,
    required: true,
  },

  supplier: {
    type: String,
    required: true,
  },

});

module.exports = mongoose.model(
  "Inventory",
  inventorySchema
);