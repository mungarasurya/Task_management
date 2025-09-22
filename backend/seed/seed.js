const bcrypt = require("bcrypt");
const sequelize = require("../config/db");
const User = require("../models/User");

(async () => {
  try {
    await sequelize.sync({ force: true }); // drops & recreates tables

    const password = await bcrypt.hash("123456", 10);

    await User.bulkCreate([
      { name: "Admin User", email: "admin@test.com", password, role: "Admin" },
      { name: "Manager One", email: "manager@test.com", password, role: "Manager" },
      { name: "Employee One", email: "employee@test.com", password, role: "Employee", manager_id: 2 },
    ]);

    console.log(" Database seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error(" Error seeding:", err);
    process.exit(1);
  }
})();
