const express = require("express");
const router = express.Router();
const { Medicine } = require("../../models");
const multer = require("multer");
const csv = require("csv-parser");
const XLSX = require("xlsx");
const fs = require("fs");

const upload = multer({ dest: "uploads/" });

const formatDate = (value) => {
  if (!value) return "2030-12-31"; // default fallback

  // Excel serial number
  if (typeof value === "number") {
    const date = XLSX.SSF.parse_date_code(value);
    return `${date.y}-${String(date.m).padStart(2, "0")}-${String(date.d).padStart(2, "0")}`;
  }

  // JS Date object
  if (value instanceof Date) {
    return value.toISOString().split("T")[0];
  }

  // DD-MM-YYYY format
  if (typeof value === "string" && value.includes("-")) {
    const parts = value.split("-");
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
  }

  const d = new Date(value);

  if (!isNaN(d.getTime())) {
    return d.toISOString().split("T")[0];
  }

  return "2030-12-31"; // fallback date
};

router.post("/bulk-upload", upload.single("file"), async (req, res) => {
  try {
    const filePath = req.file.path;
    const ext = req.file.originalname.split(".").pop();

    let medicines = [];

    // CSV FILE
    if (ext === "csv") {
      await new Promise((resolve) => {
        fs.createReadStream(filePath)
          .pipe(csv())
          .on("data", (row) => {
            medicines.push({
              name: row.name,
              company: row.company,
              type: row.type,
              price: row.price,
              stock: row.stock,
              expiry_date: formatDate(row.expiry_date),
              status: row.status || "active",
            });
          })
          .on("end", resolve);
      });
    }

    // EXCEL FILE
    if (ext === "xlsx" || ext === "xls") {
      const workbook = XLSX.readFile(filePath);
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet);

      medicines = data.map((row) => ({
        name: row.name,
        company: row.company,
        type: row.type,
        price: row.price,
        stock: row.stock,
        expiry_date: formatDate(row.expiry_date),
        status: row.status || "active",
      }));
    }

    await Medicine.bulkCreate(medicines);

    fs.unlinkSync(filePath);

    res.json({
      message: "Medicines uploaded successfully",
      total: medicines.length,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all medicines
router.get("/", async (req, res) => {
  try {
    const medicines = await Medicine.findAll({
      order: [["id", "DESC"]],
    });

    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE medicine
router.post("/", async (req, res) => {
  try {
    const { name, company, type, price, stock, expiry_date, status } = req.body;

    const medicine = await Medicine.create({
      name,
      company,
      type,
      price,
      stock,
      expiry_date,
      status,
    });

    res.status(201).json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET by id
router.get("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id);

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    res.json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id);

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    await medicine.update(req.body);

    res.json(medicine);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id);

    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }

    await medicine.destroy();

    res.json({ message: "Medicine deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;