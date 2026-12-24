const {
    getEmployeeBalances
} = require("../services/leaveBalanceServices");

async function getBalance(req, res, next) {
    try {
        const employeeId = req.params.employeeId;

        const balances = await getEmployeeBalances(employeeId);

        if (balances.length === 0) {
            return res.status(404).json({
                message: "Leave balance not found"
            });
        }

        const result = balances.map(balance => ({
            ...balance,
            availableDays: balance.allocatedDays - balance.usedDays
        }));

        res.status(200).json({
            employeeId: employeeId,
            leaveBalances: result
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    getBalance
};