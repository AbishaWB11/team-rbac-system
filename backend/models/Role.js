const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true, // 🔥 prevents duplicate Admin, Manager, etc
  },
  permissions: [
    {
      type: String,
    },
  ],
});

module.exports = mongoose.model("Role", roleSchema);