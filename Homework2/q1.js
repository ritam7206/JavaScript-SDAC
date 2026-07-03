const Products = ["Laptop", "Smartphone", "Tablet", "Headphones", "Smartwatch"];

const Product1 = { name: "Laptop", price: 100000, quantity: 5 };
const Product2 = { name: "Smartphone", price: 27000, quantity: 10 };
const Product3 = { name: "Tablet", price: 10000, quantity: 7 };
const Product4 = { name: "Headphones", price: 3000, quantity: 15 };
const Product5 = { name: "Smartwatch", price: 2500, quantity: 8 };

const [Laptop, Smartphone, Tablet, Headphones, Smartwatch] = Products;

const { name: product1Name, price: product1Price, quantity: product1Quantity } = Product1;
const { name: product2Name, price: product2Price, quantity: product2Quantity } = Product2;
const { name: product3Name, price: product3Price, quantity: product3Quantity } = Product3;
const { name: product4Name, price: product4Price, quantity: product4Quantity } = Product4;
const { name: product5Name, price: product5Price, quantity: product5Quantity } = Product5;

console.log(Laptop, Smartphone, Tablet, Headphones, Smartwatch);
console.log(product1Name, product1Price, product1Quantity);
console.log(product2Name, product2Price, product2Quantity);
console.log(product3Name, product3Price, product3Quantity);
console.log(product4Name, product4Price, product4Quantity);
console.log(product5Name, product5Price, product5Quantity);