// Env setup
require("dotenv").config();
// Core imports
const express = require("express");
const connectDB = require("./models/db")

// App init
const app = express();

// DB connect
connectDB();

// Body parser
app.use(express.json());

// Route mounts
app.use("/api/auth", require("./router/auth"));
app.use("/api/health", require("./router/health.js"));


// Root route
app.get("/", (req, res) => {
  res.send("API running...");
});

// Server start
app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
