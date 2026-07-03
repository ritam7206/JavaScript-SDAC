Student1 = {
    name : "Rita",
    age : 19,
    marks : [90, 85, 88]
}
Student2 = {
    name : "Ram",
    age : 20, 
    marks : [78, 80, 82]
}
Student3 = {
    name : "Ramesh",
    age : 21,
    marks : [85, 90, 95]
}

Students = [Student1, Student2, Student3]

function StudentFilter(Object) {
    return Object.filter(Student => Student.marks.every(Marks => Marks > 80));
}

console.log("Students with all marks greater than 80: " + StudentFilter(Students).map(Student => Student.name));