"use strict";
(() => {
    class Student {
        static totalStudents = 0;
        name;
        constructor(name) {
            this.name = name;
            Student.totalStudents++;
        }
        displayName() {
            console.log(this.name);
        }
    }
    const student = new Student("Ava");
    student.displayName();
    console.log(`Total students: ${Student.totalStudents}`);
})();
