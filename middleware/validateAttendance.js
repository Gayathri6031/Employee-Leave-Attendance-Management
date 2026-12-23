
function validateAttendance(req, res, next) {
    const { employeeId, date, status } = req.body;

    if (!employeeId || !date || !status) {
        return res.status(400).json({
            success: false,
            message: "employeeId, date and status are required"
        });
    }

    const validStatuses = ["PRESENT", "ABSENT", "HALF_DAY", "LATE"];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid attendance status"
        });
    }

    next();
}

module.exports = validateAttendance;
