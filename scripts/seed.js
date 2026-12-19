// Seeds the database with sample listings and a demo owner account.
// Usage:  npm run seed      (needs ATLASDB_URL in .env or the environment)
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}
const mongoose = require("mongoose");
const { data: sampleListings } = require("../data/sampleListings.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const DB_URL = process.env.ATLASDB_URL || process.env.MONGO_URL;
if (!DB_URL) {
  console.error("Set ATLASDB_URL before seeding.");
  process.exit(1);
}

(async () => {
  await mongoose.connect(DB_URL);

  // Demo owner for the sample listings (change the password after first login if you keep it).
  const username = process.env.SEED_USERNAME || "demo";
  const password = process.env.SEED_PASSWORD || "demo-password-change-me";
  let owner = await User.findOne({ username });
  if (!owner) {
    owner = await User.register(new User({ username, email: "demo@example.com" }), password);
  }

  await Listing.deleteMany({});
  await Listing.insertMany(sampleListings.map((l) => ({ ...l, owner: owner._id })));
  console.log(`Seeded ${sampleListings.length} listings (owner: ${username}).`);
  await mongoose.disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
