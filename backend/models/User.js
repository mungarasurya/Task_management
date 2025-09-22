const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("Admin", "Manager", "Employee"), allowNull: false },
  manager_id: { type: DataTypes.INTEGER, allowNull: true }
}, { timestamps: true });

module.exports = User;
