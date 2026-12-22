const { readData, writeData } = require("../utils/fileHandler");
const generateId = require("../utils/generateId");

// Create a new department
async function createDepartment(req, res, next) {
    try {
        const { name, description } = req.body;

        if (!name || !description) {
            return res.status(400).json({
                success: false,
                message: "Department name and description are required"
            });
        }

        const departments = await readData("departments.json");

        const department = {
            departmentId: generateId("DEP", departments),
            name,
            description
        };

        departments.push(department);

        await writeData("departments.json", departments);

        res.status(201).json({
            success: true,
            message: "Department created successfully",
            data: department
        });
    } catch (error) {
        next(error);
    }
}

// Get all departments
async function getAllDepartments(req, res, next) {
    try {
        const departments = await readData("departments.json");

        res.status(200).json({
            success: true,
            data: departments
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createDepartment,
    getAllDepartments
};