const express = require("express");
const validate = require("../middleware/validate");
const {
  updateMenuItem,
  toggleAvailability,
  updatePrice,
} = require("../validators/menuItem.validator");
const ctrl = require("../controllers/menuItem.controller");

const router = express.Router();

router.get("/:id", ctrl.getById);
router.put("/:id", validate(updateMenuItem), ctrl.update);
router.patch("/:id/availability", validate(toggleAvailability), ctrl.setAvailability);
router.patch("/:id/price", validate(updatePrice), ctrl.setPrice);
router.delete("/:id", ctrl.remove);

module.exports = router;
