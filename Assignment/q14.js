// Create a Function findMax That Accepts an Array of Numbers and Returns the
// Largest Number in the Array

function findMax(arr) {
    console.log(`Max[${arr}] : ${Math.max(...arr)}`);
}

findMax([3, 5, 7, 2, 8, -1, 4, 10, 12, 0]);

findMax([32231, 32335, 7323, 232, 3238, -133322, 42334, 104, 212, 243]);

findMax([-32233, -334325, -324347, -34432, -3424348, -15343, -344344, -343410, -133312, -23320]);