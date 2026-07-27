const express = require("express")
const { addToCart, getCart, removeFromCart } = require("../controllers/cartController")

const router = new express.Router()

// Add to Cart
router.post("/add-to-cart", addToCart)

// Get Cart
router.get("/get-cart/:userId", getCart)

// Remove from Cart
router.delete("/remove-from-cart/:id", removeFromCart)

module.exports = router