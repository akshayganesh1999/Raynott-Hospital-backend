const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        speciality: { type: String, required: true },
        department: { type: String, required: true },
        experienceYears: { type: Number, default: 0 },
        qualification: { type: String },
        bio: { type: String },
        imageUrl: { type: String },
        isAvailable: { type: Boolean, default: true }
    },
    {
        timestamps: true
    }
);

const Doctor = mongoose.model("Doctor", doctorSchema);

module.exports = Doctor;