const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Doctor = sequelize.define(
  "Doctor",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
      set(value) {
        if (!value) return;

        const formattedName = value
          .toLowerCase()
          .split(" ")
          .filter(word => word.length > 0)
          .map(
            word => word.charAt(0).toUpperCase() + word.slice(1)
          )
          .join(" ");

        this.setDataValue("name", formattedName);
      },
    },

    gender: DataTypes.STRING,

    dob: DataTypes.DATEONLY,

    phone: {
      type: DataTypes.BIGINT,
      allowNull: false,
      unique: true,
      validate: {
        isTenDigits(value) {
          const phoneStr = value.toString();
          if (!/^[0-9]{10}$/.test(phoneStr)) {
            throw new Error("Phone number must be exactly 10 digits");
          }
        },
      },
    },

    email: DataTypes.STRING,

    specialization: DataTypes.STRING,
    qualification: DataTypes.STRING,
    experience: DataTypes.INTEGER,
    registration_no: DataTypes.STRING,
    department: DataTypes.STRING,
    consultation_fee: DataTypes.INTEGER,

    /* ✅ Arrays (PostgreSQL supports native arrays) */
    available_days: {
      type: DataTypes.ARRAY(DataTypes.STRING),
    },

    from_time: DataTypes.STRING,
    to_time: DataTypes.STRING,
    slot_duration: DataTypes.INTEGER,

    hospital_name: DataTypes.STRING,
    address: DataTypes.TEXT,
    city: DataTypes.STRING,
    state: DataTypes.STRING,
    pincode: DataTypes.INTEGER,

    video_consultation: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },

    status: {
      type: DataTypes.STRING,
      defaultValue: "Active",
    },

    /* ✅ Image path or URL */
    image: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "doctors",
    timestamps: true,
  }
);

module.exports = Doctor;
