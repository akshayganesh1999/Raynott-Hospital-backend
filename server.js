const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db.js");
const doctorRoutes = require("./routes/doctorRoutes"); 
const appointmentRoutes = require("./routes/appointmentRoutes"); 
const createDefaultAdmin = require("./controllers/defaultAdmin");
const adminRoutes = require("./routes/adminRoutes"); 
const { notFound, errorHandler } = require("./middleware/errorMiddleware"); 

dotenv.config();

const app = express();

connectDB(); 

createDefaultAdmin();

app.use(cors());

app.use(express.json());

// --- Routes ---
app.get("/", (req, res) => {
    res.send("Raynott Hospital API is running");
});

app.use("/api/doctors", doctorRoutes);

app.use("/api/appointments", appointmentRoutes);

app.use("/api/admin", adminRoutes);

app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));