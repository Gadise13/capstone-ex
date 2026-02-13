const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.signup = async ({
    firstName,
    lastName,
    email,
    password,
    user_role
}) => {
    if (!firstName || !lastName || !email || !password || !user_role) {
        throw new Error("Required fields missing");
    } 

    if(!["newcomer", "volunteer"].includes(user_role)) {
        throw new Error("Invalid role");
    }

    const existingUser = await pool.query(
        "SELECT 1 FROM users WHERE email = $1", [email]
    );

    if (existingUser.rows.length > 0){
        throw new Error("Email already registered");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const userResult = await client.query(
            `INSERT INTO users (email, password_hash, user_role)
            VALUES ($1, $2, $3)
            RETURNING user_id`,
            [email, passwordHash, user_role]
        );

        const userId = userResult.rows[0].user_id;

        await client.query(
            `INSERT INTO profiles (user_id, first_name, last_name)
            VALUES ($1, $2, $3)`,
            [userId, firstName, lastName]
        );

        await client.query("COMMIT");
        return { message: "Account created successfully"};
    } catch (err) {
        await client.query("ROLLBACK");
        throw err;
    } finally {
        client.release();
    }
};

exports.signin = async ({ email, password }) => {
    if (!email || !password) {
        throw new Error("Required fields missing");
    }

    const userRes = await pool.query(
        `SELECT u.user_id, u.email, u.password_hash, u.user_role,
                p.first_name, p.last_name
         FROM users u
         LEFT JOIN profiles p ON p.user_id = u.user_id
         WHERE u.email = $1`,
         [email]
    );

    if (userRes.rows.length === 0) {
        throw new Error("Invalid email or password");
    }

    const user = userRes.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
        {
            user_id: user.user_id,
            email: user.email,
            user_role: user.user_role
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1d"}
    );

    return {
        message: "Login successful",
        token,
        user: {
            user_id: user.user_id,
            email: user.email,
            user_role: user.user_role,
            first_name: user.first_name,
            last_name: user.last_name
        }
    };
};