// Import the file system module
const fs = require("fs");

// Read the file
fs.readFile("paragraph.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  // Output the file content to the terminal
  console.log(data);
});
