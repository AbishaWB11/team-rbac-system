const express = require("express");
const router = express.Router();
const Membership = require("../models/Membership");

router.get("/", async (req, res) => {
  const { userId, teamId } = req.query;

  const membership = await Membership.findOne({ userId, teamId })
    .populate("roleId");

  if (!membership || !membership.roleId) {
    return res.json({ role: null, permissions: [] });
  }

  res.json({
    role: membership.roleId.name,
    permissions: membership.roleId.permissions
  });
});

module.exports = router;