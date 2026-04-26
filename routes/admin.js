const express = require("express")
const router = express.Router()

const auth = require("../middleware/auth")
const adminAuth = require("../middleware/adminAuth")

const { getAllUsers, deleteUser } = require("../controllers/adminController")

router.get("/users", auth, adminAuth, getAllUsers)

router.delete("/users/:id", auth, adminAuth, deleteUser)

module.exports = router