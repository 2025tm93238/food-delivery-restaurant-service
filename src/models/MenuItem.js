const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  item_id: { type: Number, required: true, unique: true },
  restaurant_id: { type: Number, required: true },
  name: { type: String, required: true },
  category: { type: String },
  price: { type: Number, required: true },
  is_available: { type: Boolean, default: true },
});

module.exports = mongoose.model("MenuItem", menuItemSchema);
