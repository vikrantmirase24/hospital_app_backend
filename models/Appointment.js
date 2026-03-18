const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Appointment = sequelize.define(
  "Appointment",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    appointment_id: {
      type: DataTypes.STRING,
      unique: true,
    },

    patient_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    doctor_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    appointment_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    time: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        is: /^(0?[1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i,
      },
    },

    status: {
      type: DataTypes.ENUM("Scheduled", "Completed", "Cancelled"),
      defaultValue: "Scheduled",
    },
  },
  {
    tableName: "appointments",
    timestamps: true,
  }
);

/* ✅ Sequelize Hook (Replacement for pre-save) */
Appointment.beforeCreate(async (appointment) => {
  if (appointment.appointment_id) return;

  const timeStr = appointment.time.toUpperCase();
  const shiftCode = timeStr.includes("AM") ? "M" : "E";

  const count = await Appointment.count({
    where: {
      appointment_id: {
        [sequelize.Sequelize.Op.like]: `APP-${shiftCode}-%`,
      },
    },
  });

  const nextNumber = String(count + 1).padStart(3, "0");
  appointment.appointment_id = `APP-${shiftCode}-${nextNumber}`;
});

module.exports = Appointment;
