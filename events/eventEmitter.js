
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Listen for attendance marked event
eventEmitter.on("attendanceMarked", (attendance) => {
    console.log("Attendance marked:", attendance.attendanceId);
});

// Listen for leave approved event
eventEmitter.on("leaveApproved", (leave) => {
    console.log("Leave approved:", leave.leaveId);
});

// Listen for leave rejected event
eventEmitter.on("leaveRejected", (leave) => {
    console.log("Leave rejected:", leave.leaveId);
});

module.exports = eventEmitter;