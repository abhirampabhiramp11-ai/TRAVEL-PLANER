const mongoose = require("mongoose")

const cartSchema = new mongoose.Schema({
    userId: String,
    packageId: String,
    title: String,
    destination: String,
    price: Number,
    duration: String,
    image: String,
})

module.exports = mongoose.model("carts", cartSchema)