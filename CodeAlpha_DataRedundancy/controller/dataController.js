const pool = require("../config/database");

// Add a new record with duplicate detection
const addRecord = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedName || !normalizedEmail) {
            return res.status(400).json({
                message: "Name and email cannot be empty"
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Invalid email format"
            });
        }

        // Check for duplicate email
        const existingRecord = await pool.query(
            "SELECT id FROM records WHERE email = $1",
            [normalizedEmail]
        );

        if (existingRecord.rows.length > 0) {
            return res.status(409).json({
                message: "Duplicate record detected!"
            });
        }

        // Insert unique record
        const result = await pool.query(
            `INSERT INTO records (name, email, phone)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [
                normalizedName,
                normalizedEmail,
                phone ? phone.trim() : null
            ]
        );

        return res.status(201).json({
            message: "Unique record added successfully!",
            record: result.rows[0]
        });

    } catch (error) {
        console.error("ADD RECORD ERROR:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "Duplicate record detected!"
            });
        }

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};


// Get all records
const getRecords = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM records ORDER BY id DESC"
        );

        return res.status(200).json({
            message: "Records fetched successfully!",
            totalRecords: result.rows.length,
            records: result.rows
        });

    } catch (error) {
        console.error("GET RECORDS ERROR:", error);

        return res.status(500).json({
            message: "Unable to fetch records"
        });
    }
};


module.exports = {
    addRecord,
    getRecords
};