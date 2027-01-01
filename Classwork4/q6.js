"use strict";
// q6.ts
function wrapInArray(value) {
    return [value];
}
function identity(arg) {
    return arg;
}
console.log(wrapInArray("hello"));
console.log(wrapInArray(42));
console.log(identity(true));
