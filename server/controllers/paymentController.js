const Razorpay = require("razorpay")

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
})

// Create Order
const createOrder = async (req, res) => {
    const { amount } = req.body
    try {
        const options = {
            amount: amount * 100,
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        }
        const order = await razorpay.orders.create(options)
        res.status(200).json(order)
    } catch (err) {
        res.status(500).json(err)
    }
}

// Refund
const refundPayment = async (req, res) => {
    const { paymentId, amount } = req.body
    try {
        const refund = await razorpay.payments.refund(paymentId, {
            amount: amount * 100,
        })
        res.status(200).json(refund)
    } catch (err) {
        res.status(500).json(err)
    }
}

module.exports = { createOrder, refundPayment }