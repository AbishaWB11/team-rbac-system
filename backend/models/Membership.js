const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  roleId: { type: mongoose.Schema.Types.ObjectId, ref: "Role" }
});

module.exports = mongoose.model("Membership", membershipSchema);