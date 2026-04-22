const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  restaurant_id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  cuisine: { type: String },
  city: { type: String },
  rating: { type: Number, default: 0 },
  is_open: { type: Boolean, default: true },
  created_at: { type: Date },
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
