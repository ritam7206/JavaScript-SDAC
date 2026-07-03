student1 = {
    name: "John Doe",
    age: 20,
    marks: [85, 90, 95]
}
student2 = {
    name: "Jane Smith",
    age: 22,
    marks: [75, 80, 70]
}
student3 = {
    name: "Alice Johnson",
    age: 21,
    marks: [88, 92, 85]
}
student4 = {
    name: "Bob Brown",
    age: 23,
    marks: [60, 65, 70]
}
student5 = {
    name: "Charlie Davis",
    age: 24,
    marks: [95, 98, 100]
}
student6 = {
    name: "Diana Evans",
    age: 20,
    marks: [55, 60, 65]
}

classA = [student1, student4]
classB = [student5, student2]
classC = [student3, student6]

function TotalMarksOfClass(classArray) {
    let totalMarks = 0;
    for (let student of classArray) {
        totalMarks += student.marks.reduce((acc, mark) => acc + mark, 0);
    }
    return totalMarks;
}

console.log("Total marks of Class A: " + TotalMarksOfClass(classA));
console.log("Total marks of Class B: " + TotalMarksOfClass(classB));
console.log("Total marks of Class C: " + TotalMarksOfClass(classC));