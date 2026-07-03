import Student from "./student.js";
const student1 = new Student(1, "Niranjana", 30, 35, 40);
console.log("Total Marks of ", student1.name, " is ", student1.getTotalMarks());
console.log("Average Marks of ", student1.name, " is ", student1.getAverageMarks());