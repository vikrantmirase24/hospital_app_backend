const express = require("express");
const router = express.Router();

const Doctor = require("../../models/Doctor");
const Patient = require("../../models/Patient");
const Appointment = require("../../models/Appointment");

// GET /api/dashboard/counts
router.get("/counts", async (req, res) => {
  try {
    const [doctorsCount, patientsCount, appointmentsCount] = await Promise.all([
      Doctor.count(),
      Patient.count(),
      Appointment.count()
    ]);

    res.status(200).json({
      success: true,
      data: {
        doctors: doctorsCount,
        patients: patientsCount,
        appointments: appointmentsCount
      }
    });
  } catch (error) {
    console.error("Dashboard count error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard counts",
      error: error.message
    });
  }
});

module.exports = router;
