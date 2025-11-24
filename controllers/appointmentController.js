const Appointment = require("../models/Appointment");

const createAppointment = async (req, res, next) => {
    try {
        const {
            patientName,
            email,
            phone,
            department,
            doctor,
            preferredDate,
            preferredTimeSlot,
            message,
        } = req.body;

        if (!patientName || !email || !phone || !department || !preferredDate || !preferredTimeSlot) {
            res.status(400);
            throw new Error("Please fill all required fields");
        }

        const appointment = await Appointment.create({
            patientName,
            email,
            phone,
            department,
            doctor,
            preferredDate,
            preferredTimeSlot,
            message,
        });

        res.status(201).json(appointment);
    } catch (error) {
        next(error);
    }
};

const getAppointments = async (req, res, next) => {
    try {
        const appointments = await Appointment.find({}).sort({ createdAt: -1 });
        res.json(appointments);
    } catch (error) {
        next(error);
    }
};

const updateAppointmentStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = ["pending", "approved", "cancelled"];

        if (!validStatuses.includes(status)) {
            res.status(400);
            throw new Error("Invalid status. Must be one of: pending, approved, cancelled.");
        }

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            res.status(404);
            throw new Error("Appointment not found");
        }

        appointment.status = status;
        const updated = await appointment.save();

        res.json(updated);
    } catch (error) {
        next(error);
    }
};

const deleteAppointment = async (req, res, next) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            res.status(404);
            throw new Error("Appointment not found");
        }

        await appointment.deleteOne();
        res.json({ message: "Appointment deleted successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createAppointment,
    getAppointments,
    updateAppointmentStatus,
    deleteAppointment,
};