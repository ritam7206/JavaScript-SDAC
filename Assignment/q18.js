// Create an arrow function named square that takes a number as a parameter and
// returns the square of that number. 

const square = (n) => {
	if (typeof n !== 'number' || Number.isNaN(n)) {
		throw new TypeError('square expects a valid number');
	}
	return n * n;
};

// Example usage:
console.log(square(5)); // 25