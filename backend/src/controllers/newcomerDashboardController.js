const dashboardService = require("../services/newcomerDashboardService");

// Profile
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await dashboardService.getProfileByUserId(userId);
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Match
const getMatch = async (req, res) => {
  try {
    const userId = req.user.id;
    const match = await dashboardService.getMatchByUserId(userId);
    res.json(match);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Schedule
const getSchedule = async (req, res) => {
  try {
    const userId = req.user.id;
    const schedule = await dashboardService.getScheduleByUserId(userId);
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getProfile, getMatch, getSchedule };
