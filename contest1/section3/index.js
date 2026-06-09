//Q1: User Email Extractor
const fs = require('fs');
const data = fs.readFileSync('users.json', 'utf8');

const users = JSON.parse(data);
const emails = users.map(user => user.email).join('\n');

fs.writeFileSync('emails.txt', emails);
console.log('Emails saved to emails.txt');

//Q2: Student Mark Report Generator
const marksData = fs.readFileSync('marks.json', 'utf8');

const students = JSON.parse(marksData); 
const marks = students.map(student => student.marks);

const highestMarks = Math.max(...marks);
const lowestMarks = Math.min(...marks);
const averageMarks = Math.round(marks.reduce((sum, mark) => sum + mark, 0) / marks.length);

const report = `Highest Marks: ${highestMarks}\nLowest Marks: ${lowestMarks}\nAverage Marks: ${averageMarks}`;

fs.writeFileSync('report.txt', report);
console.log('Report saved to report.txt');

//
