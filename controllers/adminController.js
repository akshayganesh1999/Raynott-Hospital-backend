const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

const loginAdmin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });

        if (!admin) {
            res.status(400);
            throw new Error("Invalid email or password");
        }

        const isMatch = await admin.matchPassword(password);
        if (!isMatch) {
            res.status(400);
            throw new Error("Invalid email or password");
        }

        res.json({
            _id: admin._id,
            name: admin.name,
            email: admin.email,
            token: generateToken(admin._id),
        });
    } catch (error) {
        next(error);
    }
};

const seedAdmin = async (req, res, next) => {
    try {
        const exists = await Admin.findOne({ email: "admin@raynott.com" });
        if (exists) {
            return res.json({ message: "Default admin already exists", email: exists.email });
        }

        const admin = await Admin.create({
            name: "Raynott Super Admin",
            email: "admin@raynott.com",
            password: "Admin@123",
        });

        res.json({
            message: "Default admin created successfully",
            email: admin.email,
            password: "Admin@123",
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    loginAdmin,
    seedAdmin,
};