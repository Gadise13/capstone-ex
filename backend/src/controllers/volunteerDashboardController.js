const pool = require("../config/db");

exports.getVolunteerProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      "SELECT * FROM profiles WHERE user_id = $1",
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json({ profile: result.rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Error fetching volunteer profile" });
  }
};

exports.getVolunteerMatches = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      "SELECT * FROM matches WHERE volunteer_user_id = $1",
      [userId]
    );

    res.status(200).json({ matches: result.rows });
  } catch (error) {
    res.status(500).json({ message: "Error fetching volunteer matches" });
  }
};

exports.getVolunteerSchedule = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      "SELECT * FROM schedule WHERE volunteer_user_id = $1",
      [userId]
    );

    res.status(200).json({ schedule: result.rows });
  } catch (error) {
    res.status(500).json({ message: "Error fetching volunteer schedule" });
  }
};
