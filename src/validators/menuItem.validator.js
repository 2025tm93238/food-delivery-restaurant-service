const Joi = require("joi");

const createMenuItem = Joi.object({
  name: Joi.string().trim().min(1).max(100).required(),
  category: Joi.string().trim().max(50).allow("", null),
  price: Joi.number().positive().precision(2).required(),
  is_available: Joi.boolean().default(true),
});

const updateMenuItem = Joi.object({
  name: Joi.string().trim().min(1).max(100),
  category: Joi.string().trim().max(50).allow("", null),
  price: Joi.number().positive().precision(2),
  is_available: Joi.boolean(),
}).min(1);

const toggleAvailability = Joi.object({
  is_available: Joi.boolean().required(),
});

const updatePrice = Joi.object({
  price: Joi.number().positive().precision(2).required(),
});

module.exports = {
  createMenuItem,
  updateMenuItem,
  toggleAvailability,
  updatePrice,
};
