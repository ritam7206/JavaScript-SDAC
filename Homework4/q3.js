"use strict";
class Course {
    courseName;
    courseCode;
    instructor;
    constructor(courseName, courseCode, instructor) {
        this.courseName = courseName;
        this.courseCode = courseCode;
        this.instructor = instructor;
    }
}
const course = new Course("TypeScript Basics", "TS101", "Morgan Lee");
console.log(course);
