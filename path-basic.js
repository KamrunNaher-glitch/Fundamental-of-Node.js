const path = require("path");

console.log("current file info: \n");
console.log("filename:",__filename);
console.log("Directory Name", __dirname);

console.log("\n" + "-".repeat(50) + "\n");

const filePath = "/kamrun/documents/nextlevel.pdf";
console.log("analyzing Path:",filePath, "\n");
console.log("Directory:", path.dirname(filePath));
console.log("Base Name:", path.basename(filePath));
console.log("File Extension:",path.extname(filePath));
console.log("File Name:", path.basename(filePath,path.extname(filePath)))

console.log("\n" + "-".repeat(50) + "\n");

const parsed = path.parse(filePath);
console.log("Parsed Path Object:",parsed);

console.log("\n" + "-".repeat(50) + "\n");

console.log("formetted path:", path.format(parsed))
