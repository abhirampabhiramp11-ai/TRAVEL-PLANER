const reviews = require("../models/reviewModel")

// Add Review
const addReview = async (req, res) => {
    const { userId, userName, packageId, bookingId, rating, comment } = req.body
    try {
        // Check if already reviewed
        const existing = await reviews.findOne({ userId, packageId })
        if (existing) {
            return res.status(400).json("Already reviewed this package!")
        }
        const newReview = new reviews({
            userId,
            userName,
            packageId,
            bookingId,
            rating,
            comment
        })
        await newReview.save()
        res.status(200).json(newReview)
    } catch (err) {
        res.status(500).json(err)
    }
}

// Get Reviews by Package
const getReviews = async (req, res) => {
    const { packageId } = req.params
    try {
        const allReviews = await reviews.find({ packageId })
        res.status(200).json(allReviews)
    } catch (err) {
        res.status(500).json(err)
    }
}

module.exports = { addReview, getReviews }