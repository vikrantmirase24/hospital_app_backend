const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Patient = sequelize.define(
  "Patient",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    full_name: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        notEmpty: true,
      },
      set(value) {
        if (value) {
          const formatted = value
            .toLowerCase()
            .split(" ")
            .map(
              (word) => word.charAt(0).toUpperCase() + word.slice(1)
            )
            .join(" ");

          this.setDataValue("full_name", formatted);
        }
      },
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    date_of_birth: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    age: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 0,
        max: 120,
      },
    }, 

    phone: {
      type: DataTypes.STRING,
      unique: true,
      validate: {
        is: /^[0-9]{10}$/,
      },
    },

    gender: {
      type: DataTypes.ENUM("Male", "Female", "Other"),
      allowNull: false,
    },

    blood_group: {
      type: DataTypes.ENUM(
        "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"
      ),
    },

    status: {
      type: DataTypes.ENUM("Active", "Inactive"),
      defaultValue: "Active",
    },

    /* 🏠 Address Details */
    address_line1: DataTypes.STRING,
    address_line2: DataTypes.STRING,
    city: DataTypes.STRING,
    zip: DataTypes.STRING,

    reffered_by: DataTypes.STRING,

    doctor_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "doctors",
        key: "id",
      },
    },
  },
  {
    tableName: "patients",
    timestamps: true,
  }
);

module.exports = Patient;
