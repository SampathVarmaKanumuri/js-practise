const studentdetails = require('./student').default;
const marks = require('./marks').default;
const student = studentdetails();
const studentMarks = [85, 92, 74, 82, 88];
const total = marks.calculateTotalMarks(studentMarks);
const average = marks.calculateAverageMarks(studentMarks);
console.log("STUDENT DETAILS");
console.log("Name: " + student.name);
console.log("Age: " + student.age);
console.log("Gender: " + student.gender)
console.log("college: " + student.college);
console.log("RESULTS");
console.log("Total Marks: " + total);
console.log("Average Marks: " + average);