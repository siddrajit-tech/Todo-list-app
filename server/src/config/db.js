const mongoose = require("mongoose");

async function connectDb() {
  try {
    await mongoose.connect(process.env.DATABASE_URI);
    console.log("MongoDb connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    console.error("Full error:", error);
    throw error;
  }
}

module.exports = { connectDb };
