"use strict";
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    studentId;
    grade;
    constructor(name, studentId, grade) {
        super(name);
        this.studentId = studentId;
        this.grade = grade;
    }
    getDetails() {
        return `Name: ${this.name}, Student ID: ${this.studentId}, Grade: ${this.grade}`;
    }
    getRole() {
        return "Student";
    }
}
class Teacher extends Person {
    employeeId;
    subject;
    constructor(name, employeeId, subject) {
        super(name);
        this.employeeId = employeeId;
        this.subject = subject;
    }
    getDetails() {
        return `Name: ${this.name}, Employee ID: ${this.employeeId}, Subject: ${this.subject}`;
    }
    getRole() {
        return "Teacher";
    }
}
const people = [
    new Student("Ava Patel", "S101", "A"),
    new Teacher("Morgan Lee", "T201", "TypeScript")
];
for (const person of people) {
    console.log(`${person.getRole()}: ${person.getDetails()}`);
}
