const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth"); // JWT middleware
const controller = require("../controllers/newcomerDashboardController");

router.get("/newcomer/profile", auth, controller.getProfile);
router.get("/newcomer/match", auth, controller.getMatch);
router.get("/newcomer/schedule", auth, controller.getSchedule);

module.exports = router;
