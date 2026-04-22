require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const fs = require("fs");
const readline = require("readline");
const connectDB = require("../src/config/db");
const Restaurant = require("../src/models/Restaurant");
const MenuItem = require("../src/models/MenuItem");

async function parseCSV(filePath) {
  const results = [];
  const rl = readline.createInterface({
    input: fs.createReadStream(filePath),
    crlfDelay: Infinity,
  });
  let headers = null;
  for await (const line of rl) {
    if (!line.trim()) continue;
    if (!headers) {
      headers = line.split(",").map((h) => h.trim());
    } else {
      const values = line.split(",").map((v) => v.trim());
      const obj = {};
      headers.forEach((h, i) => (obj[h] = values[i] ?? null));
      results.push(obj);
    }
  }
  return results;
}

async function seed() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error("❌ MONGO_URI not set in .env");
    process.exit(1);
  }

  try {
    await connectDB();
  } catch {
    console.error("❌ Cannot connect to MongoDB.");
    console.error("   Start it with: brew services start mongodb-community");
    console.error(`   URI: ${mongoUri}`);
    process.exit(1);
  }

  const dataDir = require("path").resolve(__dirname, "data");
  const restaurantsFile = `${dataDir}/ofd_restaurants.csv`;
  const menuItemsFile = `${dataDir}/ofd_menu_items.csv`;

  if (!fs.existsSync(restaurantsFile) || !fs.existsSync(menuItemsFile)) {
    console.error("❌ Missing CSV files in seeds/data/");
    console.error("   Required: ofd_restaurants.csv, ofd_menu_items.csv");
    process.exit(1);
  }

  const restaurantsRaw = await parseCSV(restaurantsFile);
  const menuItemsRaw = await parseCSV(menuItemsFile);

  await Restaurant.deleteMany({});
  await MenuItem.deleteMany({});

  const restaurants = restaurantsRaw.map((r) => ({
    restaurant_id: parseInt(r.restaurant_id),
    name: r.name,
    cuisine: r.cuisine,
    city: r.city,
    rating: parseFloat(r.rating),
    is_open: r.is_open === "True",
    created_at: new Date(r.created_at),
  }));

  const menuItems = menuItemsRaw.map((r) => ({
    item_id: parseInt(r.item_id),
    restaurant_id: parseInt(r.restaurant_id),
    name: r.name,
    category: r.category,
    price: parseFloat(r.price),
    is_available: r.is_available === "True",
  }));

  await Restaurant.insertMany(restaurants);
  await MenuItem.insertMany(menuItems);

  console.log(`✅ Seeded ${restaurants.length} restaurants, ${menuItems.length} menu items`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
