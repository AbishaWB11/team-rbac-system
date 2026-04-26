const express = require("express");
const router = express.Router();
const Team = require("../models/Team");

router.post("/", async (req, res) => {
  const team = await Team.create(req.body);
  res.json(team);
});

router.get("/", async (req, res) => {
  const teams = await Team.find();
  res.json(teams);
});

module.exports = router;