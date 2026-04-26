const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const { searchMatches } = require("../controllers/matchController");

router.get("/search", auth, searchMatches);

module.exports = router;