const express = require("express");
const router = express.Router();

const {
    createDepartment,
    getAllDepartments
} = require("../controllers/departmentController");

// POST - Create department
router.post("/", createDepartment);

// GET - Retrieve all departments
router.get("/", getAllDepartments);

module.exports = router;