const express = require("express");
const router = express.Router();

const {
    getBalance
} = require("../controllers/leaveBalanceController");

router.get("/:employeeId", getBalance);

module.exports = router;