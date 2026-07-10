// Define an abstract class Person with abstract methods getDetails() and getRole().
// Create two derived classes Student and Teacher that implement these methods to
// return their respective details and roles

class Person {
  constructor(name) {
    if (new.target === Person) {
      throw new Error('Person cannot be instantiated directly because it is abstract.');
    }
    this.name = name;
  }

  getDetails() {
    throw new Error('getDetails() must be implemented by subclasses.');
  }

  getRole() {
    throw new Error('getRole() must be implemented by subclasses.');
  }
}

class Student extends Person {
  constructor(name, studentId) {
    super(name);
    this.studentId = studentId;
  }

  getDetails() {
    return `${this.name} (Student ID: ${this.studentId})`;
  }

  getRole() {
    return 'Student';
  }
}

  class Teacher extends Person {
  constructor(name, subject) {
    super(name);
    this.subject = subject;
  }

  getDetails() {
    return `${this.name} (Subject: ${this.subject})`;
  }

  getRole() {
    return 'Teacher';
  }
}

const student = new Student('Alice', 101);
const teacher = new Teacher('Mr. Smith', 'Mathematics');

console.log(student.getDetails());
console.log(student.getRole());
console.log(teacher.getDetails());
console.log(teacher.getRole());