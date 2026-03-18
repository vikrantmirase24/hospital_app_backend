const express = require("express");
const router = express.Router();
const Billing = require("../../models/Billing");
const Patient = require("../../models/Patient");

/* ======================================================
   🔹 GET next billing number
   ====================================================== */
router.get("/next-billing-number", async (req, res) => {
  try {
    const lastBilling = await Billing.findOne({
      order: [["id", "DESC"]],
    });

    let nextNumber = 1;

    if (lastBilling && lastBilling.invoice_no) {
      const lastNum = parseInt(lastBilling.invoice_no.split("-")[1]);
      nextNumber = lastNum + 1;
    }

    const billingNo = `BILL-${String(nextNumber).padStart(4, "0")}`;

    res.json({ billingNo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ======================================================
   🔹 CREATE billing (POST)
   ====================================================== */
router.post("/", async (req, res) => {
  try {
    const billing = await Billing.create(req.body);

    res.status(201).json({
      message: "Billing created successfully",
      billing,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ======================================================
   🔹 GET all billings
   ====================================================== */
router.get("/", async (req, res) => {
  try {
    const billings = await Billing.findAll({
      include: {
        model: Patient,
        attributes: ["id", "first_name", "last_name"],
      },
      order: [["id", "DESC"]],
    });

    res.json(billings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ======================================================
   🔹 GET billing by ID
   ====================================================== */
router.get("/:id", async (req, res) => {
  try {
    const billing = await Billing.findByPk(req.params.id, {
      include: {
        model: Patient,
        attributes: ["id", "first_name", "last_name"],
      },
    });

    if (!billing) {
      return res.status(404).json({ message: "Billing not found" });
    }

    res.json(billing);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ======================================================
   🔹 UPDATE billing by ID
   ====================================================== */
router.put("/:id", async (req, res) => {
  try {
    const billing = await Billing.findByPk(req.params.id);

    if (!billing) {
      return res.status(404).json({ message: "Billing not found" });
    }

    await billing.update({
      patient_id: req.body.patient_id,
      patient_name: req.body.patient_name,
      date: req.body.date,
      amount: req.body.amount,
      status: req.body.status,
    });

    res.json({
      message: "Billing updated successfully",
      billing,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ======================================================
   🔹 DELETE billing by ID
   ====================================================== */
router.delete("/:id", async (req, res) => {
  try {
    const billing = await Billing.findByPk(req.params.id);

    if (!billing) {
      return res.status(404).json({ message: "Billing not found" });
    }

    await billing.destroy();

    res.json({ message: "Billing deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
