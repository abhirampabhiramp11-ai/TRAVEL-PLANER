const express = require("express")

const {
    addPackage,
    getAllPackages,
    deletePackage,
    editPackage
} = require("../controllers/packageController")

const router = new express.Router()

// Add Package
router.post("/add-package", addPackage)

// Get All Packages
router.get("/all-packages", getAllPackages)

// Delete Package
router.delete("/delete-package/:id", deletePackage)

// Edit Package
router.put("/edit-package/:id", editPackage)

module.exports = router