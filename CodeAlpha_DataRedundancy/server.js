const express = require("express");
require("dotenv").config();

const pool = require("./config/database");

const app = express();
app.use(express.static("public"));
app.use(express.json());

    const dataRoutes = require("./routes/dataRoutes");

    app.use("/api/data", dataRoutes);

app.get("/", (req, res) => {
    res.send("CodeAlpha Data Redundancy System is Running!");
});

app.get("/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({
            message: "Database connected successfully!",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});