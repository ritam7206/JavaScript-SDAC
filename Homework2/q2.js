class Product {
    name;
    productId;
    price;

    displayDetails() {
        console.log(`Product Name: ${this.name}`);
        console.log(`Product ID: ${this.productId}`);
        console.log(`Price: ${this.price}\n`);
    }

    constructor(name, productId, price) {
        this.name = name;
        this.productId = productId;
        this.price = price;     
    }
}

const o1 = new Product("Laptop", 101, 100000);
const o2 = new Product("Smartphone", 102, 27000);
const o3 = new Product("Tablet", 103, 10000);
const o4 = new Product("Headphones", 104, 3000);
const o5 = new Product("Smartwatch", 105, 2500);

o1.displayDetails();
o2.displayDetails();
o3.displayDetails();
o4.displayDetails();
o5.displayDetails();