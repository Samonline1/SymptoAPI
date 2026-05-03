// Router setup
const express = require("express");
const router = express.Router();

// Controller imports
const { searchSymptoms } = require("../controllers/searchSymptoms.js");
const { validateApiKey } = require("../middlewares/validateApiKey.js")
const { checkLimit } = require("../middlewares/checkLimit.js");
const { searchDeficiency } = require("../controllers/searchDeficiency.js");

// Search routes
router.post("/symptoms", validateApiKey, checkLimit, searchSymptoms );
router.post("/deficiency", validateApiKey, checkLimit, searchDeficiency );


// Export
module.exports = router;
