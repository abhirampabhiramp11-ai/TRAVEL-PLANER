const mongoose = require("mongoose")

const reviewSchema = new mongoose.Schema({
    userId: String,
    userName: String,
    packageId: String,
    bookingId: String,
    rating: Number,
    comment: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("reviews", reviewSchema)