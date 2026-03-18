const express = require("express");
const router = express.Router();
const Doctor = require("../../models/Doctor");
const upload = require("../../middleware/uploadDoctorImage");

// GET all doctors (already there)
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new Doctor
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const body = req.body;

    // ✅ Phone validation
    if (!body.phone || !/^[0-9]{10}$/.test(body.phone)) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be exactly 10 digits",
      });
    }

    // ✅ Check if phone already exists
    if (body.phone) {
      const existingDoctor = await Doctor.findOne({
        where: { phone: Number(body.phone) },
      });

      if (existingDoctor) {
        return res.status(400).json({
          success: false,
          message: "Phone number already exists",
        });
      }
    }

    const doctor = await Doctor.create({
      name: body.name,
      gender: body.gender,
      dob: body.dob,
      phone: body.phone ? Number(body.phone) : null,
      email: body.email,
      specialization: body.specialization,
      qualification: body.qualification,
      experience: body.experience ? Number(body.experience) : null,
      registration_no: body.registration_no,
      department: body.department,
      consultation_fee: body.consultation_fee ? Number(body.consultation_fee) : null,
      available_days: body.available_days?.split(","),
      from_time: body.from_time,
      to_time: body.to_time,
      slot_duration: body.slot_duration ? Number(body.slot_duration) : null,
      hospital_name: body.hospital_name,
      address: body.address,
      city: body.city,
      state: body.state,
      pincode: body.pincode ? Number(body.pincode) : null,
      bio: body.bio,
      languages: body.languages?.split(","),
      video_consultation: body.video_consultation === "Video Consultation Available",
      status: body.status,
      image: req.file ? req.file.filename : null,
    });

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      doctor,
    });
  } catch (err) {

    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({
        success: false,
        message: "Phone number already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

// GET doctor by ID
router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    let imageUrl = null;

    if (doctor.image) {
      imageUrl = `/uploads/doctors/${doctor.image}`;
    }

    const doctorData = {
      ...doctor.toJSON(),
      image: imageUrl,
    };

    res.json(doctorData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update existing doctor
router.put("/:id", async (req, res) => {
  try {
    const { name, specialization, phone, status } = req.body;

    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        message: "Phone number must be exactly 10 digits",
      });
    }

    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    // ✅ Check phone uniqueness (exclude current doctor)
    if (phone) {
      const existingDoctor = await Doctor.findOne({
        where: {
          phone: Number(phone),
          id: { [require("sequelize").Op.ne]: doctor.id },
        },
      });

      if (existingDoctor) {
        return res.status(400).json({
          message: "Phone number already exists",
        });
      }
    }

    doctor.name = name;
    doctor.specialization = specialization;
    doctor.phone = phone;
    doctor.status = status;

    await doctor.save();

    res.json({
      success: true,
      message: "Doctor updated successfully",
      doctor,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE doctor
router.delete("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    await doctor.destroy();
    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
