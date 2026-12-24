
const fs = require("fs").promises;
const path = require("path");
const { randomUUID } = require("crypto");
const eventEmitter = require("../events/eventEmitter");

const filePath = path.join(__dirname, "../data/leaves.json");

async function readLeaves() {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}

async function saveLeaves(leaves) {
    await fs.writeFile(
        filePath,
        JSON.stringify(leaves, null, 2)
    );
}


// 1. APPLY FOR LEAVE
const applyLeave = async (req, res) => {
    try {
        const {
            employeeId,
            leaveType,
            startDate,
            endDate,
            reason
        } = req.body;

        // Check if all fields are provided
        if (!employeeId || !leaveType ||
            !startDate || !endDate || !reason) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Validate date format and actual date
        const isValidDate = (date) => {
            if (typeof date !== "string" ||
                !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
                return false;
            }

            const parsed = new Date(`${date}T00:00:00Z`);

            return !Number.isNaN(parsed.getTime()) &&
                parsed.toISOString().slice(0, 10) === date;
        };

        if (!isValidDate(startDate) ||
            !isValidDate(endDate)) {
            return res.status(400).json({
                message: "Please enter valid dates in YYYY-MM-DD format"
            });
        }

        // Check whether end date is before start date
        if (endDate < startDate) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        // Read existing leave applications
        const leaves = await readLeaves();

        // Create a new leave application
        const newLeave = {
            leaveId: "LEV-" + randomUUID(),
            employeeId,
            leaveType,
            startDate,
            endDate,
            reason,
            status: "PENDING"
        };

        // Add new application
        leaves.push(newLeave);

        // Save into JSON file
        await saveLeaves(leaves);

        return res.status(201).json({
            message: "Leave application submitted successfully",
            leave: newLeave
        });

    } catch (error) {
        console.error("Apply leave error:", error);

        return res.status(500).json({
            message: "Failed to submit leave application"
        });
    }
};


// 2. GET ALL LEAVE APPLICATIONS
const getAllLeaves = async (req, res) => {
    try {
        const leaves = await readLeaves();

        return res.status(200).json(leaves);

    } catch (error) {
        console.error("Get leaves error:", error);

        return res.status(500).json({
            message: "Failed to retrieve leave applications"
        });
    }
};


// 3. GET LEAVE HISTORY OF AN EMPLOYEE
const getEmployeeLeaves = async (req, res) => {
    try {
        const { employeeId } = req.params;

        const leaves = await readLeaves();

        // Filter applications using employeeId
        const employeeLeaves = leaves.filter(
            leave => leave.employeeId === employeeId
        );

        return res.status(200).json({
            employeeId,
            leaveHistory: employeeLeaves
        });

    } catch (error) {
        console.error("Employee leave history error:", error);

        return res.status(500).json({
            message: "Failed to retrieve employee leave history"
        });
    }
};


 // 4. APPROVE LEAVE APPLICATION
const approveLeave = async (req, res) => {
    try {
        const { id } = req.params;

        const leaves = await readLeaves();

        const leave = leaves.find(
            item => item.leaveId === id
        );

        if (!leave) {
            return res.status(404).json({
                message: "Leave application not found"
            });
        }

        if (leave.status !== "PENDING") {
            return res.status(409).json({
                message: "Leave application already processed"
            });
        }

        leave.status = "APPROVED";

        await saveLeaves(leaves);

        eventEmitter.emit("leaveApproved", leave);

        return res.status(200).json({
            message: "Leave approved successfully",
            leave
        });

    } catch (error) {
        console.error("Approve leave error:", error);

        return res.status(500).json({
            message: "Failed to approve leave"
        });
    }
};


// 5. REJECT LEAVE APPLICATION
const rejectLeave = async (req, res) => {
    try {
        const { id } = req.params;

        const leaves = await readLeaves();

        const leave = leaves.find(
            item => item.leaveId === id
        );

        if (!leave) {
            return res.status(404).json({
                message: "Leave application not found"
            });
        }

        if (leave.status !== "PENDING") {
            return res.status(409).json({
                message: "Leave application already processed"
            });
        }

        leave.status = "REJECTED";

        await saveLeaves(leaves);

        eventEmitter.emit("leaveRejected", leave);

        return res.status(200).json({
            message: "Leave rejected successfully",
            leave
        });

    } catch (error) {
        console.error("Reject leave error:", error);

        return res.status(500).json({
            message: "Failed to reject leave"
        });
    }
};


module.exports = {
    applyLeave,
    getAllLeaves,
    getEmployeeLeaves,
    approveLeave,
    rejectLeave
};