const express = require("express")

const {
    bookTrip,
    getBookingHistory,
    cancelBooking
} = require("../controllers/bookingController")

const router = new express.Router()

// Book Trip API
router.post("/book-trip", bookTrip)

// Booking History API
router.get("/booking-history", getBookingHistory)

// Cancel Booking API
router.delete("/booking/:id", cancelBooking)

module.exports = router