const MenuItem = require("../models/MenuItem");
const Restaurant = require("../models/Restaurant");
const { errors } = require("../utils/errors");

const getNextId = async () => {
  const last = await MenuItem.findOne().sort({ item_id: -1 }).select("item_id").lean();
  return (last?.item_id ?? 0) + 1;
};

const ensureRestaurant = async (restaurant_id) => {
  const exists = await Restaurant.exists({ restaurant_id });
  if (!exists) throw errors.notFound("RESTAURANT_NOT_FOUND", `Restaurant ${restaurant_id} not found`);
};

const create = async (restaurant_id, data) => {
  await ensureRestaurant(restaurant_id);
  const item_id = await getNextId();
  const doc = await MenuItem.create({
    item_id,
    restaurant_id,
    ...data,
  });
  return doc.toObject();
};

const listByRestaurant = async (restaurant_id, { page, limit, skip, filters }) => {
  await ensureRestaurant(restaurant_id);
  const query = { restaurant_id };
  if (filters.category) query.category = new RegExp(filters.category, "i");
  if (filters.name) query.name = new RegExp(filters.name, "i");
  if (filters.is_available !== undefined) query.is_available = filters.is_available === "true";

  const [items, total] = await Promise.all([
    MenuItem.find(query).sort({ item_id: 1 }).skip(skip).limit(limit).lean(),
    MenuItem.countDocuments(query),
  ]);
  return { items, page, limit, total, totalPages: Math.ceil(total / limit) };
};

const getById = async (item_id) => {
  const item = await MenuItem.findOne({ item_id }).lean();
  if (!item) throw errors.notFound("MENU_ITEM_NOT_FOUND", `Menu item ${item_id} not found`);
  return item;
};

const update = async (item_id, data) => {
  const updated = await MenuItem.findOneAndUpdate({ item_id }, { $set: data }, { new: true }).lean();
  if (!updated) throw errors.notFound("MENU_ITEM_NOT_FOUND", `Menu item ${item_id} not found`);
  return updated;
};

const setAvailability = (item_id, is_available) => update(item_id, { is_available });
const setPrice = (item_id, price) => update(item_id, { price });

const remove = async (item_id) => {
  const deleted = await MenuItem.findOneAndDelete({ item_id });
  if (!deleted) throw errors.notFound("MENU_ITEM_NOT_FOUND", `Menu item ${item_id} not found`);
  return { item_id, deleted: true };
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
