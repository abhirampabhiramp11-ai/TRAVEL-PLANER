const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
    userId: String,
    packageId: String,
    travelers: Number,
    totalAmount: Number,
    paymentId: String,
    orderId: String,
    travelDate: String,
    bookingDate: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("bookings", bookingSchema)