// Create a class School that contains:
// a. Static member: totalStudents to track the total number of students.
// b. Non-static member: studentList to store individual student details.
// c. Methods to increment the static member and add student details to the nonstatic list.

class School {
    constructor() {
        this.name = "";
        this.studentID = 0;
        this.age = 0;
        this.grade = "";
        this.address = "";
        this.studentCount = 0;
        this.studentList = [];
    }

    static totalStudents = 0;

    static calculateTotalStudents(studentCount) {
        School.totalStudents = studentCount;
    }

    addStudentDetails(name, age, grade, address) {
        const student = { name, age, grade, address };
        this.studentList.push(student);
        School.calculateTotalStudents(this.studentList.length);
    }

    // removeStudentDetails()
    // {
    //     this.studentList.pop();
    //     School.calculateTotalStudents(this.studentList.length);
    // }
}

const school1 = new School();
school1.addStudentDetails("Santosh Labde", 17, "UG-BE-SEM-VII", "Virar East");
school1.addStudentDetails("Rakesh Narwal", 15, "X", "NalaSopara West");
school1.addStudentDetails("Sneha Bhor", 13, "VIII", "Borivali East");
school1.addStudentDetails("Prakitsha Shetty", 20, "PG-MTech-SEM-IV", "Borivali East");

console.log("\nTotal Students:", School.totalStudents);
console.log("\nStudent List:", school1.studentList);
// school1.removeStudentDetails();
// console.log("\nTotal Students:", School.totalStudents);
// console.log("\nUpdated Student List after removing the last student:", school1.studentList);