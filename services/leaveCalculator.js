function calculateLeaveDays(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new Error("Invalid date");
    }

    if (end < start) {
        throw new Error("End date cannot be before start date");
    }

    const difference = end - start;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    ) + 1;

    return days;
}

module.exports = calculateLeaveDays;