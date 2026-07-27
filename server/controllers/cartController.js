const cart = require("../models/cartModel")

// Add to Cart
const addToCart = async (req, res) => {
    const { userId, packageId, title, destination, price, duration, image } = req.body
    try {
        const existing = await cart.findOne({ userId, packageId })
        if (existing) {
            return res.status(400).json("Already in cart!")
        }
        const newCart = new cart({
            userId,
            packageId,
            title,
            destination,
            price,
            duration,
            image
        })
        await newCart.save()
        res.status(200).json(newCart)
    } catch (err) {
        res.status(500).json(err)
    }
}

// Get Cart
const getCart = async (req, res) => {
    const { userId } = req.params
    try {
        const cartItems = await cart.find({ userId })
        res.status(200).json(cartItems)
    } catch (err) {
        res.status(500).json(err)
    }
}

// Remove from Cart
const removeFromCart = async (req, res) => {
    const { id } = req.params
    try {
        await cart.findByIdAndDelete(id)
        res.status(200).json("Removed from cart!")
    } catch (err) {
        res.status(500).json(err)
    }
}

module.exports = { addToCart, getCart, removeFromCart }