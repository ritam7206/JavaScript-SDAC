"use strict";
class Student {
    name;
    studentId;
    present = false;
    constructor(name, studentId) {
        this.name = name;
        this.studentId = studentId;
    }
    markAttendance() {
        this.present = true;
    }
    getAttendanceStatus() {
        return this.present ? "Present" : "Absent";
    }
}
const student = new Student("Ava Patel", "S101");
student.markAttendance();
console.log(`${student.name}: ${student.getAttendanceStatus()}`);
