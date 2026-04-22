const menuService = require("../services/menuItem.service");
const { success } = require("../utils/response");
const { parsePagination } = require("../utils/pagination");

const create = async (req, res) => {
  const restaurant_id = parseInt(req.params.restaurantId);
  const item = await menuService.create(restaurant_id, req.body);
  success(req, res, item, 201);
};

const listByRestaurant = async (req, res) => {
  const restaurant_id = parseInt(req.params.restaurantId);
  const { page, limit, skip } = parsePagination(req.query);
  const { category, name, is_available } = req.query;
  const result = await menuService.listByRestaurant(restaurant_id, {
    page,
    limit,
    skip,
    filters: { category, name, is_available },
  });
  success(req, res, result);
};

const getById = async (req, res) => {
  const item = await menuService.getById(parseInt(req.params.id));
  success(req, res, item);
};

const update = async (req, res) => {
  const item = await menuService.update(parseInt(req.params.id), req.body);
  success(req, res, item);
};

const setAvailability = async (req, res) => {
  const item = await menuService.setAvailability(
    parseInt(req.params.id),
    req.body.is_available
  );
  success(req, res, item);
};

const setPrice = async (req, res) => {
  const item = await menuService.setPrice(parseInt(req.params.id), req.body.price);
  success(req, res, item);
};

const remove = async (req, res) => {
  const r = await menuService.remove(parseInt(req.params.id));
  success(req, res, r);
};

module.exports = {
  create,
  listByRestaurant,
  getById,
  update,
  setAvailability,
  setPrice,
  remove,
};
