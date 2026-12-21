const students = [
    { studentId: 1, name: "Aarav Sharma", marks: 85, attendance: 92 },
    { studentId: 2, name: "Neha Gupta", marks: 54, attendance: 78 },
    { studentId: 3, name: "Rohan Mehta", marks: 91, attendance: 95 },
    { studentId: 4, name: "Sneha Verma", marks: 68, attendance: 84 },
    { studentId: 5, name: "Karan Singh", marks: 76, attendance: 88 }
];

console.log("All Students:", students);

const studentWithId3 = students.find(function (student) {
    return student.studentId === 3;
});
console.log("Student with ID 3 (find):", studentWithId3);

const studentNames = students.map(function (student) {
    return student.name;
});
console.log("Student Names (map):", studentNames);

const highScorers = students.filter(function (student) {
    return student.marks >= 60;
});
console.log("Students Scoring 60 or More (filter):", highScorers);

console.log("Student Name and Marks (forEach):");
const forEachItems = [];
students.forEach(function (student) {
    const line = student.name + " - " + student.marks + " marks";
    console.log(line);
    forEachItems.push(line);
});

const totalMarks = students.reduce(function (sum, student) {
    return sum + student.marks;
}, 0);
console.log("Total Marks (reduce):", totalMarks);

const averageMarks = students.reduce(function (sum, student) {
    return sum + student.marks;
}, 0) / students.length;
console.log("Average Marks (reduce):", averageMarks.toFixed(2));

const tableRows = students.map(function (s) {
    return "<tr><td>" + s.studentId + "</td><td>" + s.name + "</td><td>" + s.marks + "</td><td>" + s.attendance + "%</td></tr>";
}).join("");

const highScorerItems = highScorers.map(function (s) {
    return "<li>" + s.name + " (ID: " + s.studentId + ", Marks: " + s.marks + ", Attendance: " + s.attendance + "%)</li>";
}).join("");

const forEachHtml = forEachItems.map(function (item) {
    return "<li>" + item + "</li>";
}).join("");

document.getElementById("output").innerHTML =
    "<div class=\"result-box\"><h2>1. All Student Records</h2>" +
    "<table><thead><tr><th>Student ID</th><th>Name</th><th>Marks</th><th>Attendance</th></tr></thead><tbody>" +
    tableRows + "</tbody></table></div>" +
    "<div class=\"result-box\"><h2>2. Search Student with ID 3 — find()</h2>" +
    "<p>ID: " + studentWithId3.studentId + " | Name: " + studentWithId3.name + " | Marks: " + studentWithId3.marks + " | Attendance: " + studentWithId3.attendance + "%</p></div>" +
    "<div class=\"result-box\"><h2>3. Student Names Array — map()</h2>" +
    "<p>" + studentNames.join(", ") + "</p></div>" +
    "<div class=\"result-box\"><h2>4. Students Scoring 60 or More — filter()</h2><ul>" + highScorerItems + "</ul></div>" +
    "<div class=\"result-box\"><h2>5. Name and Marks of Each Student — forEach()</h2><ul>" + forEachHtml + "</ul></div>" +
    "<div class=\"result-box\"><h2>6. Total &amp; Average Marks — reduce()</h2>" +
    "<p><strong>Total Marks:</strong> " + totalMarks + "</p>" +
    "<p><strong>Average Marks:</strong> " + averageMarks.toFixed(2) + "</p></div>";
