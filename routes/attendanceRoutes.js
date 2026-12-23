
const express = require("express");
const router = express.Router();

const validateAttendance = require("../middleware/validateAttendance");

const {
    markAttendance,
    getAttendanceByDate,
    getEmployeeAttendance,
    getMissingAttendance
} = require("../controllers/attendanceController");

// Mark attendance
router.post("/", validateAttendance, markAttendance);

// Get attendance by date
router.get("/", getAttendanceByDate);

// Get employee attendance history
router.get("/employee/:employeeId", getEmployeeAttendance);

// Get employees with missing attendance
router.get("/missing", getMissingAttendance);

module.exports = router;
