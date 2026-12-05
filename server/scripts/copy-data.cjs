const fs = require("node:fs");
const path = require("node:path");

const source = path.join(__dirname, "../src/data");
const destination = path.join(__dirname, "../dist/data");

fs.mkdirSync(destination, { recursive: true });
fs.cpSync(source, destination, { recursive: true });

console.log("JSON data files copied successfully!");