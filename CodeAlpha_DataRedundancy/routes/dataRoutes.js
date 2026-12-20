const express = require("express");
const router = express.Router();

const {
    addRecord,
    getRecords
} = require("../controller/dataController");

// Add a new record
router.post("/add", addRecord);

// Get all records
router.get("/all", getRecords);

module.exports = router;