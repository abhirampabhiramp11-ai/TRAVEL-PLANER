const packages = require("../models/packageModel")

// Add Package

const addPackage = async (req, res) => {

    const {
        title,
        destination,
        description,
        price,
        duration,
        image,
        images
    } = req.body

    try {

        const newPackage = new packages({
            title,
            destination,
            description,
            price,
            duration,
            image,
            images
        })

        await newPackage.save()

        res.status(200).json(newPackage)

    } catch (err) {

        res.status(500).json(err)

    }

}

// Get All Packages

const getAllPackages = async (req, res) => {

    try {

        const allPackages = await packages.find()

        res.status(200).json(allPackages)

    } catch (err) {

        res.status(500).json(err)

    }

}

// Delete Package

const deletePackage = async (req, res) => {

    const { id } = req.params

    try {

        await packages.findByIdAndDelete(id)

        res.status(200).json("Package Deleted Successfully")

    } catch (err) {

        res.status(500).json(err)

    }

}

// Edit Package

const editPackage = async (req, res) => {

    const { id } = req.params

    const {
        title,
        destination,
        description,
        price,
        duration,
        image,
        images
    } = req.body

    try {

        const updatedPackage = await packages.findByIdAndUpdate(
            id,
            {
                title,
                destination,
                description,
                price,
                duration,
                image,
                images
            },
            { new: true }
        )

        res.status(200).json(updatedPackage)

    } catch (err) {

        res.status(500).json(err)

    }

}

module.exports = {
    addPackage,
    getAllPackages,
    deletePackage,
    editPackage
}