const express = require("express")
const { createOrder, refundPayment } = require("../controllers/paymentController")

const router = new express.Router()

router.post("/create-order", createOrder)
router.post("/refund", refundPayment)

module.exports = router