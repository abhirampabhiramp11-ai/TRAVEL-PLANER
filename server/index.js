require("dotenv").config()

const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const userRouter = require("./routes/userRoutes")
const packageRouter = require("./routes/packageRoutes")
const bookingRouter = require("./routes/bookingRoutes")
const paymentRouter = require("./routes/paymentRoutes")
const cartRouter = require("./routes/cartRoutes")
const reviewRouter = require("./routes/reviewRoutes")
const app = express()

app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))
app.use(express.json())

app.use(userRouter)
app.use(packageRouter)
app.use(bookingRouter)
app.use(paymentRouter)
app.use(cartRouter)
app.use(reviewRouter)
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected")
})
.catch((err) => {
    console.log(err)
})

app.get("/", (req, res) => {
    res.send("Travel Planner Server Running")
})

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})