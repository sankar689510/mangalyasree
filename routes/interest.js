const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    sendInterest,
    getReceivedInterests,
    getSentInterests,
    acceptInterest,
    rejectInterest
} = require("../controllers/interestController");

router.post("/send", auth, sendInterest);
router.get("/received", auth, getReceivedInterests);
router.get("/sent", auth, getSentInterests);
router.put("/accept", auth, acceptInterest);
router.put("/reject", auth, rejectInterest);

module.exports = router;