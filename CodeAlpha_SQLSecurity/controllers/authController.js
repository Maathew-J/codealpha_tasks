
const pool = require("../config/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ==================================
// 1. USER REGISTRATION
// ==================================

exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate input
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const normalizedUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedUsername || !normalizedEmail) {
            return res.status(400).json({
                message: "Username and email cannot be empty"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        // Hash password using bcrypt
        const passwordHash = await bcrypt.hash(password, 12);

        // Parameterized SQL query
        const result = await pool.query(
            `INSERT INTO users
            (username, email, password_hash)
            VALUES ($1, $2, $3)
            RETURNING id, username, email, created_at`,
            [normalizedUsername, normalizedEmail, passwordHash]
        );

        res.status(201).json({
            message: "Registration successful",
            user: result.rows[0]
        });

    } catch (error) {

        if (error.code === "23505") {
            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        console.error("Registration error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// ==================================
// 2. USER LOGIN
// ==================================

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Find user using parameterized query
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = result.rows[0];

        // Compare password with stored hash
        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }

        // Generate JWT token
        const token = jwt.sign(
    {
        userId: user.id,
        email: user.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1h",
        algorithm: "HS256"
    }
);

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (error) {

        console.error("Login error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// ==================================
// 3. PROTECTED USER PROFILE
// ==================================

exports.getProfile = async (req, res) => {
    try {

        // Get user ID from verified JWT
        const userId = req.user.userId;

        // Fetch user details
        const result = await pool.query(
            `SELECT id, username, email, created_at
             FROM users
             WHERE id = $1`,
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Protected profile accessed successfully",
            user: result.rows[0]
        });

    } catch (error) {

        console.error("Profile error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
