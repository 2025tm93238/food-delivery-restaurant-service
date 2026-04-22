const express = require("express");
const restaurantRoutes = require("./restaurant.routes");
const menuItemRoutes = require("./menuItem.routes");

const router = express.Router();

router.use("/restaurants", restaurantRoutes);
router.use("/menu", menuItemRoutes);

module.exports = router;
