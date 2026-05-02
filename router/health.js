const express = require("express");
const router = express.Router();

const { searchSymptoms } = require("../controllers/searchSymptoms.js");
const { validateApiKey } = require("../middlewares/validateApiKey.js")
const { checkLimit } = require("../middlewares/checkLimit.js")

router.post("/symptoms", validateApiKey, checkLimit, searchSymptoms );
// router.post("/deficiency", validateApiKey );


module.exports = router;