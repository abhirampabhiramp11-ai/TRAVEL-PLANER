const express = require("express")
const { register, login } = require("../controllers/userController")
const users = require("../models/userModel")

const router = new express.Router()

// Register API
router.post("/register", register)

// Login API
router.post("/login", login)

// All Users API
router.get("/all-users", async (req, res) => {
  try {
    const allUsers = await users.find()
    res.status(200).json(allUsers)
  } catch (err) {
    res.status(500).json(err)
  }
})

module.exports = router