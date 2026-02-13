const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const volunteerDashboardRoutes = require("./routes/volunteerDashboardRoutes");
const profileRoutes = require("./routes/profile.routes"); 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/dashboard/volunteer", volunteerDashboardRoutes);
app.use("/api/profile", profileRoutes); 

module.exports = app;
