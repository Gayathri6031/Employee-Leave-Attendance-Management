
const express = require("express");
const router = express.Router();

const {
    applyLeave,
    getAllLeaves,
    getEmployeeLeaves,
    approveLeave,
    rejectLeave
} = require("../controllers/leaveController");

router.post("/", applyLeave);

router.get("/", getAllLeaves);

router.get("/employee/:employeeId", getEmployeeLeaves);

router.patch("/:id/approve", approveLeave);

router.patch("/:id/reject", rejectLeave);

module.exports = router;
