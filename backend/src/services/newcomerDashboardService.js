const pool = require("../db"); // your Postgres connection

// Get Profile by user
const getProfileByUserId = async (userId) => {
  const query = `
    SELECT id, name, email, language_level, bio
    FROM profile
    WHERE user_id = $1
  `;
  const { rows } = await pool.query(query, [userId]);
  return rows[0];
};

// Get Match by user
const getMatchByUserId = async (userId) => {
  const query = `
    SELECT *
    FROM match
    WHERE newcomer_id = $1
  `;
  const { rows } = await pool.query(query, [userId]);
  return rows;
};

// Get Schedule by user
const getScheduleByUserId = async (userId) => {
  const query = `
    SELECT *
    FROM schedule
    WHERE newcomer_id = $1
    ORDER BY session_date ASC
  `;
  const { rows } = await pool.query(query, [userId]);
  return rows;
};

module.exports = {
  getProfileByUserId,
  getMatchByUserId,
  getScheduleByUserId
};
