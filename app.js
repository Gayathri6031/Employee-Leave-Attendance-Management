const express = require("express");

const app = express();

app.use(express.json());

const departmentRoutes = require("./routes/departmentRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
const leaveBalanceRoutes = require("./routes/leaveBalanceRoutes");

app.use("/api/departments", departmentRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/leave-balances", leaveBalanceRoutes);


app.get("/", (req, res) => {
    res.send("Employee Leave and Attendance Management API is running!");
});

const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

module.exports = app;