const { readData } = require("../utils/fileHandler");

async function validateEmployee(req, res, next) {
    try {
        const { name, email, departmentId, joiningDate, status } = req.body;

        // Check required fields
        if (!name || !email || !departmentId || !joiningDate || !status) {
            return res.status(400).json({
                success: false,
                message: "All employee fields are required"
            });
        }

        // Check email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email format"
            });
        }

        // Check whether email already exists
        const employees = await readData("employees.json");

        const emailExists = employees.some(
            employee => employee.email.toLowerCase() === email.toLowerCase()
        );

        if (emailExists) {
            return res.status(409).json({
                success: false,
                message: "Employee email already exists"
            });
        }

        next();
    } catch (error) {
        next(error);
    }
}

module.exports = validateEmployee;