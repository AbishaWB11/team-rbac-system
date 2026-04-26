const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/rbac");
const authRoutes = require("./routes/authRoutes");

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/teams", require("./routes/teamRoutes"));
app.use("/api/roles", require("./routes/roleRoutes"));
app.use("/api/membership", require("./routes/membershipRoutes"));
app.use("/api/permissions", require("./routes/permissionRoutes"));
app.use("/api/auth", authRoutes);

app.listen(5000, () => console.log("Server running "));