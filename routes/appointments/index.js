const express = require("express");
const router = express.Router();
const Appointment = require("../../models/Appointment")

// GET all appointments (already there)
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.findAll();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new Appointment
router.post("/", async (req, res) => {
  try {
    const { patient_name, doctor_name, appointment_date, time,status } = req.body;
    if (!patient_name || !doctor_name) {
      return res.status(400).json({ message: "Patient Name and Doctor Name are required" });
    }
    const newAppointment = new Appointment({
      patient_name,
      doctor_name,
      appointment_date,
      time,
      status,
    });

    const savedAppointment = await newAppointment.save();
    res.status(201).json(savedAppointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET Appointment by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    res.status(200).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update existing Appointment
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { patient_name, doctor_name, appointment_date, time,status } = req.body;
    console.log(req.body);

    if (!patient_name || !doctor_name) {
      return res.status(400).json({
        message: "Patient Name and Doctor Name are required",
      });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      {
        patient_name,
        doctor_name,
        appointment_date,
        time,
        status,
      },
      {
        new: true,      
        runValidators: true,
      }
    );

    if (!updatedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json(updatedAppointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE Appointment
router.delete("/:id", async (req, res) => {
  try {
    const deletedAppointment = await Appointment.findByIdAndDelete(req.params.id);

    if (!deletedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({ message: "Appointment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
