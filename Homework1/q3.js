listOfMarks = [58, 60, 68, 82, 78];
increaseMarks = function(Object) {
    return Object.map(mark => mark + 10);
}
console.log("Original marks: " + listOfMarks);
console.log("Increased marks: " + increaseMarks(listOfMarks));
