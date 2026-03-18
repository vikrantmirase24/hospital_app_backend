// models/Billing.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Billing = sequelize.define(
  "Billing",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    invoice_no: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },

    patient_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },

    status: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "Billings", 
    timestamps: true,
  }
);

module.exports = Billing;
