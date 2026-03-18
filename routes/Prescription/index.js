const express = require("express");
const router = express.Router();

const { Prescription, PrescriptionMedicine, Patient, Doctor } = require("../../models");


// GET all prescriptions
router.get("/", async (req, res) => {
    try {

        const prescriptions = await Prescription.findAll({
            include: [
                {
                    model: Patient,
                    attributes: ["id", "full_name", "phone"]
                },
                {
                    model: Doctor,
                    attributes: ["id", "name", "specialization"]
                },
                {
                    model: PrescriptionMedicine
                }
            ],
            order: [["id", "DESC"]]
        });

        res.json({
            success: true,
            data: prescriptions
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});


// POST create new prescription
router.post("/", async (req, res) => {
    try {
        const {
            patient_id,
            doctor_id,
            prescription_date,
            notes,
            medicines
        } = req.body;

        if (!patient_id || !prescription_date) {
            return res.status(400).json({
                message: "patient_id and prescription_date required",
            });
        }

        const newPrescription = await Prescription.create({
            patient_id,
            doctor_id,
            prescription_date,
            notes
        });

        // medicines save
        if (medicines && medicines.length > 0) {

            const medicineData = medicines.map((med) => ({
                prescription_id: newPrescription.id,
                type: med.type,
                medicine_name: med.name,
                dosage: med.dosage,
                meal: med.meal,
                duration: med.duration,
            }));

            await PrescriptionMedicine.bulkCreate(medicineData);
        }

        res.status(201).json({
            message: "Prescription created successfully",
            prescription: newPrescription
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});


// GET prescription by ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const prescription = await Prescription.findByPk(id, {
            include: [PrescriptionMedicine, Patient, Doctor],
        });

        if (!prescription) {
            return res.status(404).json({ message: "Prescription not found" });
        }

        res.json(prescription);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// DELETE prescription
router.delete("/:id", async (req, res) => {
    try {

        const { id } = req.params;

        await PrescriptionMedicine.destroy({
            where: { prescription_id: id }
        });

        await Prescription.destroy({
            where: { id }
        });

        res.json({
            message: "Prescription deleted successfully",
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;