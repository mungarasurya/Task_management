const express = require("express");
const Project = require("../models/Project");
const User = require("../models/User");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// ✅ Get projects (role-based)
router.get("/", authenticateToken, async (req, res) => {
  try {
    const user = req.user;

    let projects;
    if (user.role === "Admin") {
      projects = await Project.findAll({
        include: [{ model: User, as: "employee", attributes: ["id", "name", "email"] }],
      });
    } else if (user.role === "Employee") {
      projects = await Project.findAll({
        where: { assigned_to: user.id },
        include: [{ model: User, as: "employee", attributes: ["id", "name", "email"] }],
      });
    } else {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Create project (Admin only)
router.post("/", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ message: "Only admin can create projects" });
    }

    const { title, description, employeeId } = req.body;

    const project = await Project.create({
      title,
      description,
      assigned_to: employeeId,
    });

    res.status(201).json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
