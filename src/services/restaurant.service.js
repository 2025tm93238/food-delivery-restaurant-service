const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");
const { errors } = require("../utils/errors");

const getNextId = async () => {
  const last = await Restaurant.findOne().sort({ restaurant_id: -1 }).select("restaurant_id").lean();
  return (last?.restaurant_id ?? 0) + 1;
};

const create = async (data) => {
  const restaurant_id = await getNextId();
  const doc = await Restaurant.create({
    restaurant_id,
    ...data,
    created_at: new Date(),
  });
  return doc.toObject();
};

const list = async ({ page, limit, skip, filters }) => {
  const query = {};
  if (filters.city) query.city = new RegExp(filters.city, "i");
  if (filters.cuisine) query.cuisine = new RegExp(filters.cuisine, "i");
  if (filters.name) query.name = new RegExp(filters.name, "i");
  if (filters.is_open !== undefined) query.is_open = filters.is_open === "true";
  if (filters.min_rating) query.rating = { $gte: parseFloat(filters.min_rating) };

  const [items, total] = await Promise.all([
    Restaurant.find(query).sort({ restaurant_id: 1 }).skip(skip).limit(limit).lean(),
    Restaurant.countDocuments(query),
  ]);
  return { items, page, limit, total, totalPages: Math.ceil(total / limit) };
};

const getById = async (restaurant_id) => {
  const r = await Restaurant.findOne({ restaurant_id }).lean();
  if (!r) throw errors.notFound("RESTAURANT_NOT_FOUND", `Restaurant ${restaurant_id} not found`);
  return r;
};

const update = async (restaurant_id, data) => {
  const updated = await Restaurant.findOneAndUpdate(
    { restaurant_id },
    { $set: data },
    { new: true }
  ).lean();
  if (!updated) throw errors.notFound("RESTAURANT_NOT_FOUND", `Restaurant ${restaurant_id} not found`);
  return updated;
};

const setOpen = async (restaurant_id, is_open) => {
  return update(restaurant_id, { is_open });
};

const remove = async (restaurant_id) => {
  const deleted = await Restaurant.findOneAndDelete({ restaurant_id });
  if (!deleted) throw errors.notFound("RESTAURANT_NOT_FOUND", `Restaurant ${restaurant_id} not found`);
  await MenuItem.deleteMany({ restaurant_id });
  return { restaurant_id, deleted: true };
};

module.exports = { create, list, getById, update, setOpen, remove };
