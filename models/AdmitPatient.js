const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const AdmitPatient = sequelize.define(
  "AdmitPatient",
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

    admission_type: {
      type: DataTypes.STRING,
    },

    room_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    bed_number: {
      type: DataTypes.STRING,
    },

    admit_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    reason: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    diagnosis: {
      type: DataTypes.TEXT,
    },

    attendant_name: {
      type: DataTypes.STRING,
    },

    relation: {
      type: DataTypes.STRING,
    },

    attendant_phone: {
      type: DataTypes.STRING,
    },

    payment_type: {
      type: DataTypes.STRING,
    },

    advance_amount: {
      type: DataTypes.FLOAT,
    },

    status: {
      type: DataTypes.STRING,
      defaultValue: "Admitted",
    },
  },
  {
    tableName: "admit_patients",
    timestamps: true,
  }
);

module.exports = AdmitPatient;