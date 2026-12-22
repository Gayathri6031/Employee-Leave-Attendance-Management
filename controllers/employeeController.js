const { readData, writeData } = require("../utils/fileHandler");
const generateId = require("../utils/generateId");

// Register a new employee
async function createEmployee(req, res, next) {
    try {
        const { name, email, departmentId, joiningDate, status } = req.body;

        const departments = await readData("departments.json");

        const departmentExists = departments.some(
            department => department.departmentId === departmentId
        );

        if (!departmentExists) {
            return res.status(404).json({
                success: false,
                message: "Department not found"
            });
        }

        const employees = await readData("employees.json");

        const employee = {
            employeeId: generateId("EMP", employees),
            name,
            email,
            departmentId,
            joiningDate,
            status
        };

        employees.push(employee);

        await writeData("employees.json", employees);

        res.status(201).json({
            success: true,
            message: "Employee registered successfully",
            data: employee
        });
    } catch (error) {
        next(error);
    }
}

// Get all employees
async function getAllEmployees(req, res, next) {
    try {
        let employees = await readData("employees.json");

        const { departmentId } = req.query;

        if (departmentId) {
            employees = employees.filter(
                employee => employee.departmentId === departmentId
            );
        }

        res.status(200).json({
            success: true,
            data: employees
        });
    } catch (error) {
        next(error);
    }
}

// Get employee by ID
async function getEmployeeById(req, res, next) {
    try {
        const employees = await readData("employees.json");

        const employee = employees.find(
            employee => employee.employeeId === req.params.id
        );

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        res.status(200).json({
            success: true,
            data: employee
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById
};