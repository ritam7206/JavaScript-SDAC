"use strict";
// q3.ts
class Book {
    title;
    author;
    price;
    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;
    }
    printBook() {
        console.log(`${this.title} by ${this.author} - $${this.price}`);
    }
}
const book = new Book("TypeScript Handbook", "Microsoft", 29.99);
book.printBook();
