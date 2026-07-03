endSemMarks =[34,85,43,68,64,66,77,90,46,35,78,89,45]

function gradeConversion(Object) {
     return Object.map(marks => {
        if (marks >= 90) {
            return "A+";
        } else if (marks >= 80) {
            return "A";
        } else if (marks >= 70) {
            return "B";
        } else if (marks >= 60) {
            return "C";
        } else if (marks >= 50) {
            return "D";
        } else if(marks >= 45){
            return "P";
        }else {
            return "F";
        }
    })
}

function filterStudentsOnMarks(Object, minMarks) {
    return Object.filter(marks => marks >= minMarks);
}

function  TotalMarksOfStudents(Object) {
    return Object.reduce((total, marks) => total + marks, 0);
}

console.log("Grade Conversion of end semester marks: " + gradeConversion(endSemMarks))
console.log("Students with marks above 75: " + filterStudentsOnMarks(endSemMarks, 75))
console.log("Total marks of students: " + TotalMarksOfStudents(endSemMarks))
