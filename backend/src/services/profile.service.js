const pool = require("../config/db");

exports.getMyProfile = async (userId) => {
  const result = await pool.query(
    `
    SELECT
      u.user_id            AS "userId",
      u.email              AS "email",

      p.first_name         AS "firstName",
      p.last_name          AS "lastName",
      p.gender             AS "gender",
      p.availability       AS "availability",
      p.location           AS "location",
      p.native_language    AS "preferredLanguage",
      p.bio                AS "moto",
      p.age                AS "age",
      p.language_level     AS "languageLevel"
    FROM users u
    LEFT JOIN profiles p
      ON p.user_id = u.user_id
    WHERE u.user_id = $1
    `,
    [userId]
  );

  if (result.rows.length === 0) {
    throw new Error("User not found");
  }

  return result.rows[0];
};

exports.updateMyProfile = async (userId, body) => {
  const {
    firstName,
    lastName,
    email,
    preferredLanguage,
    availability,
    gender,
    location,
    moto,
    age,
    languageLevel,
  } = body;

  if (!firstName || !lastName || !email) {
    throw new Error("firstName, lastName, email are required");
  }

  await pool.query(
    `
    UPDATE users
    SET email = $1
    WHERE user_id = $2
    `,
    [email, userId]
  );

  const result = await pool.query(
    `
    INSERT INTO profiles (
      user_id,
      first_name,
      last_name,
      gender,
      availability,
      location,
      native_language,
      bio,
      age,
      language_level
    )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    ON CONFLICT (user_id)
    DO UPDATE SET
      first_name      = EXCLUDED.first_name,
      last_name       = EXCLUDED.last_name,
      gender          = EXCLUDED.gender,
      availability    = EXCLUDED.availability,
      location        = EXCLUDED.location,
      native_language = EXCLUDED.native_language,
      bio             = EXCLUDED.bio,
      age             = EXCLUDED.age,
      language_level  = EXCLUDED.language_level
    RETURNING *
    `,
    [
      userId,
      firstName,
      lastName,
      gender || null,
      availability || null,
      location || null,
      preferredLanguage || null,
      moto || null,
      age ?? null,
      languageLevel || null,
    ]
  );

  return result.rows[0];
};
