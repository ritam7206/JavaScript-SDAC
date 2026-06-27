const orders = [
  { id: 101, customer: 'Alice', amount: 120 },
  { id: 102, customer: 'Bob', amount: 85 },
  { id: 103, customer: 'Charlie', amount: 200 }
];

function calculateTotalSales(orderList) {
  return orderList.reduce((total, order) => total + order.amount, 0);
}

const totalSales = calculateTotalSales(orders);
console.log('Total sales:', totalSales);
