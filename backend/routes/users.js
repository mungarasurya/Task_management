const express = require("express");
const router = express.Router();
const User = require("../models/User");
const auth = require("../middleware/auth");
const bcrypt = require("bcryptjs");

// ✅ Get users
router.get("/", auth, async (req, res) => {
  try {
    const user = req.user;

    if (user.role === "Admin") {
      // Admin sees all Employees
      const users = await User.findAll({ where: { role: "Employee" } });
      return res.json(users);
    }

    if (user.role === "Manager") {
      // Manager sees only their employees
      const users = await User.findAll({
        where: { manager_id: user.id, role: "Employee" },
      });
      return res.json(users);
    }

    // Employee sees self
    const self = await User.findByPk(user.id);
    return res.json(self);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ Admin: Create Employee
router.post("/", auth, async (req, res) => {
  try {
    const user = req.user;
    if (user.role !== "Admin")
      return res.status(403).json({ message: "Forbidden" });

    const { name, email, password, role, manager_id } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      manager_id: role === "Employee" ? manager_id : null,
    });

    res.json(newUser);
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
