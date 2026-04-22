const restaurantService = require("../services/restaurant.service");
const { success } = require("../utils/response");
const { parsePagination } = require("../utils/pagination");

const create = async (req, res) => {
  const r = await restaurantService.create(req.body);
  success(req, res, r, 201);
};

const list = async (req, res) => {
  const { page, limit, skip } = parsePagination(req.query);
  const { city, cuisine, name, is_open, min_rating } = req.query;
  const result = await restaurantService.list({
    page,
    limit,
    skip,
    filters: { city, cuisine, name, is_open, min_rating },
  });
  success(req, res, result);
};

const getById = async (req, res) => {
  const id = parseInt(req.params.id);
  const r = await restaurantService.getById(id);
  success(req, res, r);
};

const update = async (req, res) => {
  const id = parseInt(req.params.id);
  const r = await restaurantService.update(id, req.body);
  success(req, res, r);
};

const setOpen = async (req, res) => {
  const id = parseInt(req.params.id);
  const r = await restaurantService.setOpen(id, req.body.is_open);
  success(req, res, r);
};

const remove = async (req, res) => {
  const id = parseInt(req.params.id);
  const r = await restaurantService.remove(id);
  success(req, res, r);
};

module.exports = { create, list, getById, update, setOpen, remove };
