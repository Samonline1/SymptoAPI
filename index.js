// Env setup
require("dotenv").config();
// Core imports
const express = require("express");
const connectDB = require("./models/db")

// App init
const app = express();

// DB connect
connectDB();

// View engine
app.set("view engine", "ejs");
app.set("views", "views");

// Body parser
app.use(express.json());

// Route mounts
app.use("/api/auth", require("./router/auth"));
app.use("/api/health", require("./router/health.js"));


// Root route
app.get("/", (req, res) => {
  res.render("home");
});

// Server start
app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
