const express = require("express");
const {
    createAppointment,
    getAppointments,
    updateAppointmentStatus,
    deleteAppointment,
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createAppointment);

router.get("/", protect, getAppointments);
router.patch("/:id/status", protect, updateAppointmentStatus);
router.delete("/:id", protect, deleteAppointment);

module.exports = router;