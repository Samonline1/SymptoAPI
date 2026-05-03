// Core imports
const express = require("express");
const mongoose = require("mongoose");
// Env setup
require("dotenv").config();


// DB helper
const connectDB = async () => {
  try {
    // DB connect
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "SYMPTO"
    });

    // Success log
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Error log
    console.error("DB connection error:", error);
    process.exit(1);
  }
};

// Export
module.exports = connectDB;
