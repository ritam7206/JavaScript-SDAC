"use strict";
(() => {
    class Student {
        name;
        studentId;
        grade;
        address;
        constructor(name, studentId, grade, address) {
            this.name = name;
            this.studentId = studentId;
            this.grade = grade;
            this.address = address;
        }
        displayInfo() {
            console.log(`Name: ${this.name}\nStudent ID: ${this.studentId}\nGrade: ${this.grade}\nAddress: ${this.address}`);
        }
    }
    const student = new Student("Ava Patel", "S101", "A", "12 Main Street");
    student.displayInfo();
})();
