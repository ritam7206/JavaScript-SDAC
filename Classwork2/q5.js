//Rest parameters
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3)); // 6
console.log(sum(10, 20, 30, 40)); // 100
console.log(sum(5, 15, 25, 35, 45)+"\n"); // 125

//Default parameters
function sub(a, b = 5) {
  return a - b;
}

console.log(sub(2)); // -3
console.log(sub(2, 3)+"\n"); // -1

//Default parameters and rest parameters
function multiply(a, b=10, ...rest) {
  let result = a * b;
  for (const num of rest) {
    result *= num;
  }
  return result;
}

console.log(multiply(2)); // 20 (2 * 10)
console.log(multiply(2, 3)); // 6
console.log(multiply(2, 3, 4)); // 24
console.log(multiply(2, 3, 4, 5)); // 120