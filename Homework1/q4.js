studentMarks =[34,85,43,68,64,66,77,90,45]

function filterPassedStudents(Object) {
    return Object.filter(Marks => Marks >= 45);
}

console.log("Passed students marks: " + filterPassedStudents(studentMarks));