const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(
    __dirname,
    "../data/leaveBalances.json"
);

// Read all leave balances
async function getAllBalances() {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}

// Get balances for one employee
async function getEmployeeBalances(employeeId) {
    const balances = await getAllBalances();

    return balances.filter(
        balance => balance.employeeId === employeeId
    );
}

// Check available leave
async function checkBalance(employeeId, leaveType, days) {
    const balances = await getAllBalances();

    const balance = balances.find(
        item =>
            item.employeeId === employeeId &&
            item.leaveType === leaveType
    );

    if (!balance) {
        throw new Error("Leave balance not found");
    }

    const availableDays =
        balance.allocatedDays - balance.usedDays;

    if (days > availableDays) {
        throw new Error("Insufficient leave balance");
    }

    return true;
}

// Deduct approved leave
async function deductLeave(employeeId, leaveType, days) {
    const balances = await getAllBalances();

    const balance = balances.find(
        item =>
            item.employeeId === employeeId &&
            item.leaveType === leaveType
    );

    if (!balance) {
        throw new Error("Leave balance not found");
    }

    const availableDays =
        balance.allocatedDays - balance.usedDays;

    if (days <= 0 || days > availableDays) {
        throw new Error("Insufficient leave balance");
    }

    balance.usedDays += days;

    await fs.writeFile(
        filePath,
        JSON.stringify(balances, null, 4)
    );

    return balance;
}

module.exports = {
    getAllBalances,
    getEmployeeBalances,
    checkBalance,
    deductLeave
};