// Implement an anonymous function assigned to the variable multiplyByTwo that Take
// number as a parameter and multiplies each element by 2

const multiplyByTwo = function(numbers) {
	if (!Array.isArray(numbers)) throw new TypeError('numbers must be an array');
	return numbers.map(n => {
		const num = Number(n);
		if (Number.isNaN(num)) return NaN;
		return num * 2;
	});
};

// Example:
console.log(multiplyByTwo([1, 2, 3, 4])); // [2,4,6,8]