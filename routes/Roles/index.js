const express = require("express");
const router = express.Router();
const Role = require("../../models/Role");

// GET all roles
router.get("/", async (req, res) => {
  try {
    const roles = await Role.findAll();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
