const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Prescription = sequelize.define(
  "Prescription",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    patient_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "patients",
        key: "id",
      },
      onDelete: "CASCADE",
    },

    doctor_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "doctors",
        key: "id",
      },
      onDelete: "SET NULL",
    },

    prescription_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    notes: {
      type: DataTypes.TEXT,
    },
  },
  {
    tableName: "prescriptions",
    timestamps: true,
  }
);

module.exports = Prescription;