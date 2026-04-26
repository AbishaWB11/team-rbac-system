const express = require("express");
const router = express.Router();
const Membership = require("../models/Membership");

// Assign role
router.post("/", async (req, res) => {
  const membership = await Membership.create(req.body);
  res.json(membership);
});

// Remove user from team
router.delete("/", async (req, res) => {
  const { userId, teamId } = req.body;
  await Membership.deleteOne({ userId, teamId });
  res.json({ message: "Removed" });
});

// Update role
router.put("/", async (req, res) => {
  const { userId, teamId, roleId } = req.body;
  await Membership.findOneAndUpdate(
    { userId, teamId },
    { roleId }
  );
  res.json({ message: "Updated" });
});

module.exports = router;