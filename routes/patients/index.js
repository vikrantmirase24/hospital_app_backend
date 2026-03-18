const express = require("express");
const router = express.Router();
const Patient = require("../../models/Patient");

// GET all patients (already there)
router.get("/", async (req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new patient
router.post("/", async (req, res) => {
  try {
    const {
      full_name,
      email,
      date_of_birth,
      age,
      phone,
      gender,
      blood_group,
      status,
      address_line1,
      address_line2,
      city,
      zip,
      reffered_by,
      doctor_id
    } = req.body;

    if (!full_name ) {
      return res.status(400).json({
        message: "Full name is required",
      });
    }

    const newPatient = await Patient.create({
      full_name,
      email,
      date_of_birth,
      age,
      phone,
      gender,
      blood_group,
      status: status || "Active",
      address_line1,
      address_line2,
      city,
      zip,
      reffered_by,
      doctor_id
    });

    res.status(201).json(newPatient);
  } catch (err) {
    console.error(err);

    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({
        message: "Patient with this email already exists",
      });
    }

    res.status(500).json({ error: err.message });
  }
});

// GET patient by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const patient = await Patient.findByPk(id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update existing patient
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      full_name,
      email,
      date_of_birth,
      age,
      phone,
      gender,
      blood_group,
      status,
      address_line1,
      address_line2,
      city,
      zip,
    } = req.body;

    if (!full_name ) {
      return res.status(400).json({
        message: "Full name is required",
      });
    }

    const patient = await Patient.findByPk(id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    await patient.update({
      full_name,
      email,
      date_of_birth,
      age,
      phone,
      gender,
      blood_group,
      status,
      address_line1,
      address_line2,
      city,
      zip,
    });

    res.status(200).json(patient);
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({
        message: "Patient with this email already exists",
      });
    }

    res.status(500).json({ error: err.message });
  }
});

// DELETE patient
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const patient = await Patient.findByPk(id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    await patient.destroy();

    res.status(200).json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
