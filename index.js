require("dotenv").config();
const express = require("express");
const connectDB = require("./models/db")

const app = express();

connectDB();

// parsers
app.use(express.json());

// routes
app.use("/api/auth", require("./router/auth"));
app.use("/api/health", require("./router/health.js"));


// ping test
app.get("/", (req, res) => {
  res.send("API running...");
});

// listen
app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
