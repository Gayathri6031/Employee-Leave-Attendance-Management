
const { readData, writeData } = require("../utils/fileHandler");
const generateId = require("../utils/generateId");
const eventEmitter = require("../events/eventEmitter");

// Validate date format and actual calendar date
function isValidDate(date) {
    return /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        !isNaN(Date.parse(date)) &&
        new Date(date).toISOString().slice(0, 10) === date;
}

// Mark employee attendance
async function markAttendance(req, res, next) {
    try {
        const { employeeId, date, checkIn, checkOut, status } = req.body;

        if (!employeeId || !date || !status) {
            return res.status(400).json({
                success: false,
                message: "employeeId, date and status are required"
            });
        }

        const employees = await readData("employees.json");

        const employee = employees.find(
            emp => emp.employeeId === employeeId
        );

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        if (employee.status !== "Active") {
            return res.status(400).json({
                success: false,
                message: "Employee is not active"
            });
        }

        if (!isValidDate(date)) {
            return res.status(400).json({
                success: false,
                message: "Invalid date format. Use YYYY-MM-DD"
            });
        }

        const validStatuses = ["PRESENT", "ABSENT", "HALF_DAY", "LATE"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid attendance status"
            });
        }

        if (status !== "ABSENT") {
            const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

            if (!checkIn || !checkOut ||
                !timePattern.test(checkIn) ||
                !timePattern.test(checkOut)) {
                return res.status(400).json({
                    success: false,
                    message: "Valid checkIn and checkOut times are required (HH:mm)"
                });
            }

            if (checkOut <= checkIn) {
                return res.status(400).json({
                    success: false,
                    message: "Check-out must be after check-in"
                });
            }
        }

        const attendance = await readData("attendance.json");

        const duplicate = attendance.find(
            record =>
                record.employeeId === employeeId &&
                record.date === date
        );

        if (duplicate) {
            return res.status(409).json({
                success: false,
                message: "Attendance already marked for this employee on this date"
            });
        }

        const newAttendance = {
            attendanceId: generateId("ATT", attendance),
            employeeId,
            date,
            checkIn: status === "ABSENT" ? null : checkIn,
            checkOut: status === "ABSENT" ? null : checkOut,
            status
        };

        attendance.push(newAttendance);

        await writeData("attendance.json", attendance);

        eventEmitter.emit("attendanceMarked", newAttendance);

        res.status(201).json({
            success: true,
            message: "Attendance marked successfully",
            data: newAttendance
        });

    } catch (error) {
        next(error);
    }
}

// Get attendance by date
async function getAttendanceByDate(req, res, next) {
    try {
        const { date } = req.query;

        if (!date || !isValidDate(date)) {
            return res.status(400).json({
                success: false,
                message: "A valid date is required (YYYY-MM-DD)"
            });
        }

        const attendance = await readData("attendance.json");

        const records = attendance.filter(
            record => record.date === date
        );

        res.status(200).json({
            success: true,
            count: records.length,
            data: records
        });

    } catch (error) {
        next(error);
    }
}

// Get attendance history of an employee
async function getEmployeeAttendance(req, res, next) {
    try {
        const { employeeId } = req.params;

        const employees = await readData("employees.json");

        const employee = employees.find(
            emp => emp.employeeId === employeeId
        );

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        const attendance = await readData("attendance.json");

        const records = attendance
            .filter(record => record.employeeId === employeeId)
            .sort((a, b) => b.date.localeCompare(a.date));

        res.status(200).json({
            success: true,
            count: records.length,
            data: records
        });

    } catch (error) {
        next(error);
    }
}

// Get employees with missing attendance
async function getMissingAttendance(req, res, next) {
    try {
        const { date } = req.query;

        if (!date || !isValidDate(date)) {
            return res.status(400).json({
                success: false,
                message: "A valid date is required (YYYY-MM-DD)"
            });
        }

        const employees = await readData("employees.json");
        const attendance = await readData("attendance.json");

        const activeEmployees = employees.filter(
            employee => employee.status === "Active"
        );

        const presentEmployeeIds = attendance
            .filter(record => record.date === date)
            .map(record => record.employeeId);

        const missingEmployees = activeEmployees.filter(
            employee => !presentEmployeeIds.includes(employee.employeeId)
        );

        res.status(200).json({
            success: true,
            date,
            count: missingEmployees.length,
            data: missingEmployees
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    markAttendance,
    getAttendanceByDate,
    getEmployeeAttendance,
    getMissingAttendance
};
