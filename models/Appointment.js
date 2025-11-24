const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
    {
        patientName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        department: { type: String, required: true },
        doctor: { type: String },
        preferredDate: { type: Date, required: true },
        preferredTimeSlot: { type: String, required: true },
        message: { type: String },
        status: {
            type: String,
            enum: ["pending", "approved", "cancelled"],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

module.exports = Appointment;