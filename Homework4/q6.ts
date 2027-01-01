function getStudentInfo<T>(info: T): T {
    return info;
}

const studentName = getStudentInfo<string>("Ava Patel");
const studentId = getStudentInfo<number>(101);
const studentGrade = getStudentInfo<string>("A");

console.log(studentName);
console.log(studentId);
console.log(studentGrade);
