const express = require("express");
const router = express.Router();

const {
    createEmployee,
    getAllEmployees,
    getEmployeeById
} = require("../controllers/employeeController");

const validateEmployee = require("../middleware/validateEmployee");

// Register employee
router.post("/", validateEmployee, createEmployee);

// Get all employees or filter by department
router.get("/", getAllEmployees);

// Get employee by ID
router.get("/:id", getEmployeeById);

module.exports = router;