const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const BlacklistedToken = sequelize.define(
  "BlacklistedToken",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    token: {
      type: DataTypes.TEXT,
      allowNull: false,
      unique: true,
    },

    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
      index: true,
    },
  },
  {
    tableName: "blacklisted_tokens",
    timestamps: true,
  }
);

module.exports = BlacklistedToken;
