const express = require("express");
const router = express.Router();

const {
  getVolunteerProfile,
  getVolunteerMatches,
  getVolunteerSchedule,
} = require("../controllers/volunteerDashboardController");

const { authenticateToken } = require("../middlewares/authMiddleware");

router.get("/profile", authenticateToken, getVolunteerProfile);
router.get("/matches", authenticateToken, getVolunteerMatches);
router.get("/schedule", authenticateToken, getVolunteerSchedule);

module.exports = router;
