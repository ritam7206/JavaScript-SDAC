calculateGrade = (score) => {
  if (score >= 90) {
    return 'A';
  } else if (score >= 75) {
    return 'B';
  } else if (score >= 65) {
    return 'C';
  } else if (score >= 55) {
    return 'D';
  } else if (score >= 45) {
    return 'P';
  } else {
    return 'F';
  }
};
console.log("Grade for score 88: " + calculateGrade(88));
console.log("Grade for score 53: " + calculateGrade(53));
console.log("Grade for score 46: " + calculateGrade(46));
console.log("Grade for score 30: " + calculateGrade(30));