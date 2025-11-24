const Doctor = require("../models/Doctor.js");

const getDoctors = async (req, res, next) => {
    try {
        const doctors = await Doctor.find({});
        res.json(doctors);
    } catch (error) {
        next(error);
    }
};

const getDoctorById = async (req, res, next) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            res.status(404);
            throw new Error("Doctor not found");
        }
        res.json(doctor);
    } catch (error) {
        next(error);
    }
};

const seedDoctors = async (req, res, next) => {
    try {
        const count = await Doctor.countDocuments();
        if (count > 0) {
            return res.json({ message: "Doctors already seeded" });
        }

        const sampleDoctors = [
            {
                name: "Dr. Ananya Nair",
                speciality: "Cardiology",
                department: "Heart & Vascular",
                experienceYears: 12,
                qualification: "MD, DM (Cardiology)",
                bio: "Expert in interventional cardiology and preventive heart care.",
                imageUrl: "https://via.placeholder.com/300x300?text=Dr+Ananya+Nair"
            },
            {
                name: "Dr. Rahul Menon",
                speciality: "Neurology",
                department: "Brain & Spine",
                experienceYears: 10,
                qualification: "MD, DM (Neurology)",
                bio: "Specialist in stroke, epilepsy, and neuro-rehabilitation.",
                imageUrl: "https://via.placeholder.com/300x300?text=Dr+Rahul+Menon"
            },
            {
                name: "Dr. Meera Iyer",
                speciality: "Pediatrics",
                department: "Child Care",
                experienceYears: 8,
                qualification: "MD (Pediatrics)",
                bio: "Passionate about holistic child health and vaccination.",
                imageUrl: "https://via.placeholder.com/300x300?text=Dr+Meera+Iyer"
            }
        ];

        const created = await Doctor.insertMany(sampleDoctors);
        res.json({ message: "Doctors seeded", count: created.length });
    } catch (error) {
        next(error);
    }
};


const createDoctor = async (req, res, next) => {
    try {
        const {
            name,
            speciality,
            department,
            experienceYears,
            qualification,
            bio,
            imageUrl,
            isAvailable
        } = req.body;

        if (!name || !speciality || !department) {
            res.status(400);
            throw new Error("Please fill out required fields: Name, Speciality, and Department");
        }

        const doctor = new Doctor({
            name,
            speciality,
            department,
            experienceYears,
            qualification,
            bio,
            imageUrl,
            isAvailable: isAvailable !== undefined ? isAvailable : true,
        });

        const createdDoctor = await doctor.save();
        res.status(201).json(createdDoctor);
    } catch (error) {
        next(error);
    }
};

const deleteDoctor = async (req, res) => {
    const doctor = await Doctor.findById(req.params.id);

    if (doctor) {
        await doctor.deleteOne();
        res.json({ message: "Doctor removed" });
    } else {
        res.status(404);
        throw new Error("Doctor not found");
    }
};

module.exports = {
    getDoctors,
    getDoctorById,
    seedDoctors,
    createDoctor,
    deleteDoctor,
};