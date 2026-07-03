StudentsMarks = [23, 34, 54, 76, 79, 90, 88, 89, 45, 43, 65]

function findTopper(Object) {
    let maxMarks = Math.max(...Object);
    return Object.filter(marks => marks === maxMarks);
}

console.log("Topper Marks: " + findTopper(StudentsMarks))