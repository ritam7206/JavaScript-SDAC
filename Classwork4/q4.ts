// q4.ts
abstract class Shape {
  abstract calculateArea(): number;

  describe(): void {
    console.log(`Area: ${this.calculateArea()}`);
  }
}

class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super();
  }

  calculateArea(): number {
    return this.width * this.height;
  }
}

const rect = new Rectangle(10, 5);
rect.describe();