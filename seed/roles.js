const Role = require("../models/Role");

const roles = [
  { name: "SUPER_ADMIN", level: 1 },
  { name: "HOSPITAL_ADMIN", level: 2 },
  { name: "DOCTOR", level: 3 },
  { name: "NURSE", level: 4 },
  { name: "RECEPTIONIST", level: 5 },
  { name: "LAB_TECH", level: 6 },
  { name: "ACCOUNTANT", level: 7 },
];

async function seedRoles() {
  for (const role of roles) {
    await Role.findOrCreate({
      where: { name: role.name },
      defaults: role,
    });
  }
}

module.exports = seedRoles;
