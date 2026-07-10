// Define a class named Student with the following attributes:
// a. name, studentId, grade, address.
// b. Include a method displayInfo() that prints all the student’s details. 
class Student {
    name;
    studentID;
    grade;
    address;

    displayInfio()
    {
        console.log(`Student Details:\n1. Name: ${this.name}\n2. Student ID: ${this.studentID}\n3. Grade: ${this.grade}\n4. Address: ${this.address}\n`);
    }

    constructor(name,studentID,grade,address)
    {
        this.name = name;
        this.studentID = studentID;
        this.grade = grade;                             
        this.address = address;
    }
}

const Student1 = new Student("Santosh",34232,'XII','Virar East');
const Student2 = new Student("Rakesh",32342,'X','NalaSopara West');
const Student3 = new Student('Sneha',32668,'VIII','Borivali East');
const Student4 = new Student('Prakitsha',43462,'PG-FY-SEM-II','Borivali East');

Student1.displayInfio();
Student2.displayInfio();
Student3.displayInfio();
Student4.displayInfio();



