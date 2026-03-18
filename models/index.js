// models/index.js
const User = require("./User");
const Role = require("./Role");
const Patient = require("./Patient");
const Doctor = require("./Doctor");
const Appointment = require("./Appointment");
const Billing = require("./Billing");
const AdmitPatient = require("./AdmitPatient");
const Prescription = require("./Prescription");
const Medicine = require("./Medicine");
const PrescriptionMedicine = require("./PrescriptionMedicine");

// Associations
Role.hasMany(User, { foreignKey: "role_id" });
User.belongsTo(Role, { foreignKey: "role_id" });

// Optional: link Doctor -> Patient
Doctor.hasMany(Patient, { foreignKey: "doctor_id" });
Patient.belongsTo(Doctor, { foreignKey: "doctor_id" });

// models/Patient.js
Patient.hasMany(Billing, { foreignKey: "patient_id" });
Billing.belongsTo(Patient, { foreignKey: "patient_id" });

Patient.hasMany(AdmitPatient, { foreignKey: "patient_id" });
AdmitPatient.belongsTo(Patient, { foreignKey: "patient_id" });

Doctor.hasMany(AdmitPatient, { foreignKey: "doctor_id" });
AdmitPatient.belongsTo(Doctor, { foreignKey: "doctor_id" });

Prescription.hasMany(PrescriptionMedicine, { foreignKey: "prescription_id", });
PrescriptionMedicine.belongsTo(Prescription, { foreignKey: "prescription_id", });

// Prescription -> Patient
Prescription.belongsTo(Patient, { foreignKey: "patient_id" });
Patient.hasMany(Prescription, { foreignKey: "patient_id" });

// Prescription -> Doctor
Prescription.belongsTo(Doctor, { foreignKey: "doctor_id" });
Doctor.hasMany(Prescription, { foreignKey: "doctor_id" });

// Export models
module.exports = { User, Role, Patient, Doctor, Appointment, Billing, AdmitPatient, Prescription, Medicine, PrescriptionMedicine };
