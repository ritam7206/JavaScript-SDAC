"use strict";
// q4.ts
class Shape {
    describe() {
        console.log(`Area: ${this.calculateArea()}`);
    }
}
class Rectangle extends Shape {
    width;
    height;
    constructor(width, height) {
        super();
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
}
const rect = new Rectangle(10, 5);
rect.describe();
