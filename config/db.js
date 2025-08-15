const mongoose = require("mongoose");
require("dotenv").config();
const { MONGODB_URI } =
  process.env ||
  "mongodb+srv://anupamverma8765:T4NPgY3biIYywjGq@cluster0.1tihgsc.mongodb.net/anupamportfolio";

const dbConection = () => {
  mongoose
    .connect(MONGODB_URI)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((error) => {
      console.error("Database connection failed:", error);
    });
};

module.exports = dbConection;
