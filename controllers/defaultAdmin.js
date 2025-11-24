const Admin = require("../models/Admin");

const createDefaultAdmin = async () => {
    try {
        const existing = await Admin.findOne({ email: "admin@raynott.com" });

        if (existing) {
            console.log("✔ Default admin already exists");
            return;
        }

        const admin = await Admin.create({
            name: "Raynott Super Admin",
            email: "admin@raynott.com",
            password: "Admin@123",
        });

        console.log("Default admin created:");
        console.log("    Email: admin@raynott.com");
    } catch (err) {
        console.error("Failed to create default admin:", err.message);
    }
};

module.exports = createDefaultAdmin;