const express = require("express");
const router = express.Router();
const Role = require("../models/Role");

// ✅ CREATE ROLE (NO DUPLICATES)
router.post("/", async (req, res) => {
  try {
    const { name, permissions } = req.body;

    if (!name || !permissions || permissions.length === 0) {
      return res.status(400).json({ message: "Name & permissions required" });
    }

    // 🔥 Prevent duplicate roles
    const existingRole = await Role.findOne({ name });

    if (existingRole) {
      return res.status(400).json({ message: "Role already exists" });
    }

    const role = await Role.create({
      name,
      permissions,
    });

    res.json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET ALL ROLES
router.get("/", async (req, res) => {
  try {
    const roles = await Role.find();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;