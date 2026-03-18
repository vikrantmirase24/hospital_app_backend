const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const PrescriptionMedicine = sequelize.define(
  "PrescriptionMedicine",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    prescription_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    type: {
      type: DataTypes.STRING,
    },

    medicine_name: {
      type: DataTypes.STRING,
    },

    dosage: {
      type: DataTypes.STRING,
    },

    meal: {
      type: DataTypes.STRING,
    },

    duration: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "prescription_medicines",
    timestamps: false,
  }
);

module.exports = PrescriptionMedicine;