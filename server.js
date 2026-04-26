require("dotenv").config()

const express = require("express")
const cors = require("cors")
const path = require("path")

const authRoutes = require("./routes/auth")
const profileRoutes = require("./routes/profile")
const matchRoutes = require("./routes/match")
const interestRoutes = require("./routes/interest")
const adminRoutes = require("./routes/admin")

const app = express()

app.use(cors())
app.use(express.json())

// serve uploaded images
app.use("/uploads", express.static("uploads"))

// API routes
app.use("/api/auth", authRoutes)
app.use("/api/profile", profileRoutes)
app.use("/api/matches", matchRoutes)
app.use("/api/interests", interestRoutes)

app.use("/api/admin", adminRoutes)


// serve frontend folder
app.use(express.static(path.join(__dirname, "../mangalyasree-backend/frontend")))


// default route → open website
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../mangalyasree-bankend/frontend/index.html"))
})


const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log("Server running on port", PORT)
})