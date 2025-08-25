const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

// Load env vars from project root .env.local
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const { Schema, model, models } = mongoose;
const Plant =
  models.Plant ||
  model(
    "Plant",
    new Schema({
      name: { type: String, required: true, trim: true },
      price: { type: Number, required: true },
      categories: [{ type: String, required: true, trim: true }],
      inStock: { type: Boolean, default: true },
      imageUrl: { type: String },
    })
  );

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {});
    console.log("MongoDB Connected...");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await dbConnect();
    const plants = JSON.parse(
      fs.readFileSync(`${__dirname}/plants.json`, "utf-8")
    );

    await Plant.deleteMany();
    await Plant.insertMany(plants);

    console.log("Data Imported...");
    process.exit();
  } catch (err) {
    console.error(err);
  }
};

const deleteData = async () => {
  try {
    await dbConnect();
    await Plant.deleteMany();
    console.log("Data Destroyed...");
    process.exit();
  } catch (err) {
    console.error(err);
  }
};

if (process.argv[2] === "-i") {
  importData();
} else if (process.argv[2] === "-d") {
  deleteData();
}
