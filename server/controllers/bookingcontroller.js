const bookings = require("../models/bookingModel")
const users = require("../models/userModel")
const packages = require("../models/packageModel")

// Book Trip
const bookTrip = async (req, res) => {
    const { userId, packageId, travelers, totalAmount } = req.body
    try {
        const newBooking = new bookings({
            userId,
            packageId,
            travelers,
            totalAmount
        })
        await newBooking.save()
        res.status(200).json(newBooking)
    } catch (err) {
        res.status(500).json(err)
    }
}

// Get Booking History
const getBookingHistory = async (req, res) => {
    try {
        const allBookings = await bookings.find()

        const bookingsWithDetails = await Promise.all(
            allBookings.map(async (booking) => {
                const user = await users.findById(booking.userId)
                const pkg = await packages.findById(booking.packageId)
                return {
                    ...booking._doc,
                    userName: user ? user.username : "Unknown",
                    userEmail: user ? user.email : "Unknown",
                    packageName: pkg ? pkg.title : "Unknown",
                    destination: pkg ? pkg.destination : "Unknown",
                }
            })
        )

        res.status(200).json(bookingsWithDetails)
    } catch (err) {
        res.status(500).json(err)
    }
}

// Cancel Booking
const cancelBooking = async (req, res) => {
    const { id } = req.params
    try {
        await bookings.findByIdAndDelete(id)
        res.status(200).json("Booking Cancelled Successfully")
    } catch (err) {
        res.status(500).json(err)
    }
}

module.exports = {
    bookTrip,
    getBookingHistory,
    cancelBooking
}