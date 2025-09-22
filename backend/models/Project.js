const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const User = require("./User");

const Project = sequelize.define("Project", {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  assigned_to: { type: DataTypes.INTEGER, allowNull: false },
});

// ✅ relation: Project belongs to a User (employee)
Project.belongsTo(User, { foreignKey: "assigned_to", as: "employee" });

module.exports = Project;
