const express = require("express");
const router = express.Router();
const AdmitPatient = require("../../models/AdmitPatient");
const { Patient, Doctor } = require("../../models");

// GET all admitted patients
router.get("/", async (req, res) => {
  try {
    const admitpatients = await AdmitPatient.findAll({
      include: [
        {
          model: Patient,
          attributes: ["id", "full_name", "phone"],
        },
        {
          model: Doctor,
          attributes: ["id", "name"],
        },
      ],
      order: [["id", "DESC"]],
    });

    res.json(admitpatients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create admit patient
router.post("/", async (req, res) => {
  try {

    const admitPatient = await AdmitPatient.create(req.body);

    res.status(201).json(admitPatient);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET patient by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const admitpatients = await AdmitPatient.findByPk(id);

    if (!admitpatients) {
      return res.status(404).json({ message: "Admitted patient not found" });
    }

    res.status(200).json(admitpatients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update existing patient
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      patient_id,
      doctor_id,
      room_type,
      admit_date,
      reason,
    } = req.body;

    const admitpatients = await AdmitPatient.findByPk(id);

    if (!admitpatients) {
      return res.status(404).json({ message: "Admitted patient not found" });
    }

    await admitpatients.update({
      patient_id,
      doctor_id,
      room_type,
      admit_date,
      reason,
    });

    res.status(200).json(admitpatients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE patient
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const admitnewPatient = await AdmitPatient.findByPk(id);

    if (!admitnewPatient) {
      return res.status(404).json({ message: "Admitted patient not found" });
    }

    await admitnewPatient.destroy();

    res.status(200).json({ message: "Admitted patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;