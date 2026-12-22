function generateId(prefix, records) {
    const nextNumber = records.length + 1;
    return `${prefix}${String(nextNumber).padStart(3, "0")}`;
}

module.exports = generateId;