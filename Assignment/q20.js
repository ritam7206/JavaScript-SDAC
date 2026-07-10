// Write a named function filterEvenNumbers that takes an array of numbers as a
// parameter and returns a new array containing only the even numbers. 

function filterEvenNumbers(numbers) {
	if (!Array.isArray(numbers)) throw new TypeError('numbers must be an array');
	return numbers.filter(n => {
		const num = Number(n);
		if (Number.isNaN(num)) return false;
		return num % 2 === 0;
	});
}

// Example:
console.log(filterEvenNumbers([1,2,3,4,5,6])); // [2,4,6]