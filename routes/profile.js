const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const {
    uploadPhoto,
    updateProfile,
    getMyProfile,
    getProfile
} = require("../controllers/profileController");

router.post("/upload-photo", auth, upload.single("photo"), uploadPhoto);

router.put("/update", auth, updateProfile);

router.get("/me", auth, getMyProfile);

router.get("/:id", auth, getProfile);

module.exports = router;