const users = require("../models/userModel")
const jwt = require("jsonwebtoken")

// Register

const register = async (req, res) => {

    const { username, email, password } = req.body

    try {

        const existingUser = await users.findOne({ email })

        if (existingUser) {

            res.status(406).json("User already exists")

        } else {

            const newUser = new users({
                username,
                email,
                password
            })

            await newUser.save()

            res.status(200).json(newUser)

        }

    } catch (err) {

        res.status(500).json(err)

    }

}


// Login

const login = async (req, res) => {

    const { email, password } = req.body

    try {

        const existingUser = await users.findOne({
            email,
            password
        })

        if (existingUser) {

            const token = jwt.sign(
                { userId: existingUser._id },
                process.env.JWT_SECRET
            )

            res.status(200).json({
                user: existingUser,
                token,
                userId: existingUser._id,
                role: existingUser.role
            })

        } else {

            res.status(404).json("Invalid Email or Password")

        }

    } catch (err) {

        res.status(500).json(err)

    }

}

module.exports = {
    register,
    login
}