
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Listen for attendance marked event
eventEmitter.on("attendanceMarked", (attendance) => {
    console.log("Attendance marked:", attendance.attendanceId);
});

module.exports = eventEmitter;
