const Joi = require("joi");

const createRestaurant = Joi.object({
  name: Joi.string().trim().min(1).max(100).required(),
  cuisine: Joi.string().trim().max(50).allow("", null),
  city: Joi.string().trim().max(50).required(),
  rating: Joi.number().min(0).max(5).default(0),
  is_open: Joi.boolean().default(true),
});

const updateRestaurant = Joi.object({
  name: Joi.string().trim().min(1).max(100),
  cuisine: Joi.string().trim().max(50).allow("", null),
  city: Joi.string().trim().max(50),
  rating: Joi.number().min(0).max(5),
  is_open: Joi.boolean(),
}).min(1);

const toggleOpen = Joi.object({
  is_open: Joi.boolean().required(),
});

module.exports = { createRestaurant, updateRestaurant, toggleOpen };
