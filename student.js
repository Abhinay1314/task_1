const fs = require('fs');

// Read data from students.json
fs.readFile('students.json', 'utf8', (err, data) => {
    if (err) {
        console.log("Error reading file:", err);
        return;
    }

    const students = JSON.parse(data);

    console.log("Student Details:");
    console.log("----------------");

    students.forEach((student, index) => {
        console.log(`Student ${index + 1}`);
        console.log(`Name   : ${student.name}`);
        console.log(`Course : ${student.course}`);
        console.log(`Marks  : ${student.marks}`);
        console.log(`City   : ${student.city}`);
        console.log("----------------");
    });
});