const mongoose = require("mongoose")

const packageSchema = new mongoose.Schema({
    title: String,
    destination: String,
    description: String,
    price: Number,
    duration: String,
    image: String,
    images: [String],
})

module.exports = mongoose.model("packages", packageSchema)