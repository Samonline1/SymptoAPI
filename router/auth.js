// Router setup
const express = require("express");
const router = express.Router();

// Controller import
const { registerUser } = require("../controllers/authController.js");

// Auth route
router.post("/register", registerUser  )

// Export
module.exports = router;
