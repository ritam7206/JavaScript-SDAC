p1 = {
    id: 1,
    name: "Wireless Mouse",
    price: 2569.94
};
p2 = {
    id: 2,
    name: "Mechanical Keyboard",
    price: 8523.62
};
p3 = {
    id: 3,
    name: "USB-C Cable",
    price: 1142.62
};
p4 = {
    id: 4,
    name: "External Hard Drive",
    price: 8568.18
};
p5 = {
    id: 5,
    name: "Laptop Stand",
    price: 1500.00
};

var TransactionID = 0;

function calculateTotalCost(...values) {
  let discountRate = 0.1;
  let prices = values;

  if (values.length > 0 && typeof values[0] === "number" && values[0] <= 1) {
    discountRate = values[0];
    prices = values.slice(1);
  }

  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount;

  TransactionID++;
  return `Price Breakdown:\nTransaction ID: ORDPAY${TransactionID}\nOriginal Price: ${subtotal.toFixed(2)}\nDiscount Price: -${discountAmount.toFixed(2)}\nTotal Price: ${total.toFixed(2)}\n`;
}

console.log(calculateTotalCost(p3.price, p4.price, p5.price));
console.log(calculateTotalCost(0.2, p1.price, p3.price));
console.log(calculateTotalCost(0.15, p2.price, p4.price, p5.price));
console.log(calculateTotalCost(p1.price, p2.price, p3.price, p4.price, p5.price));