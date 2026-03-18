const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/db");
const seedRoles = require("./seed/roles");
const { User, Role, Patient, Doctor, Appointment, AdmitPatient, Medicine,Prescription } = require("./models");

const dashboardRoutes = require("./routes/Dashboard/index");

const app = express();
app.use(cors());
app.use(express.json());

/* ✅ Async Bootstrap Function */
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL Connected");

    await sequelize.sync({ alter: true });
    await seedRoles();

    app.use("/api/auth", require("./routes/auth"));
    app.use("/api/patients", require("./routes/patients"));
    app.use("/api/doctors", require("./routes/doctors"));
    app.use("/api/appointments", require("./routes/appointments"));
    app.use("/api/billing", require("./routes/billing"));
    app.use("/api/dashboard", dashboardRoutes);
    app.use("/uploads", express.static("uploads"));
    app.use("/api/roles", require("./routes/Roles"));
    app.use("/api/admit-patients", require("./routes/admitpatient"));
    app.use("/api/prescriptions", require("./routes/Prescription"));
    app.use("/api/medicines", require("./routes/Medicines"));

    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  } catch (error) {
    console.error("❌ Server failed to start:", error);
  }
}

startServer();
