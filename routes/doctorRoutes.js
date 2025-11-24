const express = require("express");
const {
    getDoctors,
    getDoctorById,
    seedDoctors,
    createDoctor,
    deleteDoctor
} = require("../controllers/doctorController.js");

const router = express.Router();

router.get("/", getDoctors); 
router.get("/:id", getDoctorById);

router.get("/seed", seedDoctors);

router.post("/", createDoctor);
router.delete("/:id", deleteDoctor);

module.exports = router;