// q3.ts
class Book {
  title: string;
  author: string;
  price: number;

  constructor(title: string, author: string, price: number) {
    this.title = title;
    this.author = author;
    this.price = price;
  }

  printBook(): void {
    console.log(`${this.title} by ${this.author} - $${this.price}`);
  }
}

const book = new Book("TypeScript Handbook", "Microsoft", 29.99);
book.printBook();