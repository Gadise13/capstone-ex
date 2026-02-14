const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = require('./app');

// Import routes
const newcomerDashboardRoutes = require("./routes/newcomerDashboardRoutes");

// Register routes BEFORE starting the server
app.use("/api/dashboard", newcomerDashboardRoutes);

const PORT = process.env.PORT || 5500;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
