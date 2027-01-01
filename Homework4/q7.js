"use strict";
class Institute {
    name;
    constructor(name) {
        this.name = name;
    }
}
class School extends Institute {
    students = [];
    getInstitutionType() {
        return "School";
    }
    addStudent(student) {
        if (this.students.some((existing) => existing.studentId === student.studentId)) {
            throw new Error(`Student ${student.studentId} is already enrolled at ${this.name}.`);
        }
        this.students.push(student);
    }
    removeStudent(studentId) {
        const index = this.students.findIndex((student) => student.studentId === studentId);
        if (index === -1) {
            return false;
        }
        this.students.splice(index, 1);
        return true;
    }
    getStudentCount() {
        return this.students.length;
    }
}
class College extends Institute {
    students = [];
    getInstitutionType() {
        return "College";
    }
    addStudent(student) {
        if (this.students.some((existing) => existing.studentId === student.studentId)) {
            throw new Error(`Student ${student.studentId} is already enrolled at ${this.name}.`);
        }
        this.students.push(student);
    }
    removeStudent(studentId) {
        const index = this.students.findIndex((student) => student.studentId === studentId);
        if (index === -1) {
            return false;
        }
        this.students.splice(index, 1);
        return true;
    }
    getStudentCount() {
        return this.students.length;
    }
}
const school = new School("Greenwood School");
const college = new College("Northview College");
school.addStudent({ studentId: "S101", name: "Ava Patel" });
college.addStudent({ studentId: "C201", name: "Noah Kim" });
const institutions = [school, college];
for (const institution of institutions) {
    console.log(`${institution.name} (${institution.getInstitutionType()}): ` +
        `${institution.getStudentCount()} student(s)`);
}
school.removeStudent("S101");
console.log(`${school.name} after removal: ${school.getStudentCount()} student(s)`);
