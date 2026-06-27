function calculateDivide(a, b) {
    try {
        if (b != 0) {
            return a / b;
        } else {
            throw new Error("Division by zero is not allowed.");
        }
    } catch (error) {
        return error.message;
    }
}
console.log(calculateDivide(10, 2)); // Output: 5

console.log(calculateDivide(10, 0)); // Output: Division by zero is not allowed.