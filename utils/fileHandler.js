const fs = require("fs").promises;
const path = require("path");

// Read data from a JSON file
async function readData(filename) {
    const filePath = path.join(__dirname, "..", "data", filename);
    console.log("Looking for file:", filePath);
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}

// Write data into a JSON file
async function writeData(filename, data) {
    const filePath = path.join(__dirname, "..", "data", filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

module.exports = { readData, writeData };