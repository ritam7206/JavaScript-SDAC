// Demonstrate Import /Export in JS

// In the same folder create a module `mathUtils.js` with named and default exports.
// This file imports both forms and logs results. Note: to run in Node.js set "type": "module"
import description, { sum, multiply, TAX_RATE } from './mathUtils.js';

console.log('module description:', description());
console.log('sum(2,3):', sum(2, 3));
console.log('multiply(4,5):', multiply(4, 5));
console.log('TAX_RATE:', TAX_RATE);