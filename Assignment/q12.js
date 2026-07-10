// Create a generic function getStudentInfo<T>(info: T): T that returns any type of
// student information, such as name, ID, or grade.

// In plain JavaScript we don't have TypeScript generics, but a function that
// returns the same value demonstrates the same behavior.
function getStudentInfo(info) {
    return info;
}

class Student {
    constructor(name, age, grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }

    // returns whatever info is passed through (demonstrates generic behavior)
    getStudentInfo(info) {
        return getStudentInfo(info);
    }

    getAllInfo() {
        return { name: this.name, age: this.age, grade: this.grade };
    }
}

// Examples
console.log(getStudentInfo('Ritam')); // string
console.log(getStudentInfo(12345)); // number (e.g., student ID)
console.log(getStudentInfo({ name: 'Ritam', id: 12345 })); // object

const student1 = new Student('Ritam', 22, 'UnderGraduate');
console.log(student1.getAllInfo());
console.log(student1.getStudentInfo({ preferredName: 'Rit' }));