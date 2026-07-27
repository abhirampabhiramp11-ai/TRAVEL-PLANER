const express = require("express")
const { addReview, getReviews } = require("../controllers/reviewController")

const router = new express.Router()

// Add Review
router.post("/add-review", addReview)

// Get Reviews by Package
router.get("/get-reviews/:packageId", getReviews)

module.exports = router