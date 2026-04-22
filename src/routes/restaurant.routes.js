const express = require("express");
const validate = require("../middleware/validate");
const {
  createRestaurant,
  updateRestaurant,
  toggleOpen,
} = require("../validators/restaurant.validator");
const { createMenuItem } = require("../validators/menuItem.validator");
const rCtrl = require("../controllers/restaurant.controller");
const mCtrl = require("../controllers/menuItem.controller");

const router = express.Router();

router.post("/", validate(createRestaurant), rCtrl.create);
router.get("/", rCtrl.list);
router.get("/:id", rCtrl.getById);
router.put("/:id", validate(updateRestaurant), rCtrl.update);
router.patch("/:id/open", validate(toggleOpen), rCtrl.setOpen);
router.delete("/:id", rCtrl.remove);

router.post(
  "/:restaurantId/menu",
  validate(createMenuItem),
  mCtrl.create
);
router.get("/:restaurantId/menu", mCtrl.listByRestaurant);

module.exports = router;
