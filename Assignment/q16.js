// Write a program to find the total sales from an array of Order objects in an ecommerce system. 

// Example orders: orders may have `amount`/`total` or an `items` array
const Orders = [
	{ id: 1, amount: 29.99 },
	{ id: 2, total: 50.00 },
	{ id: 3, items: [ { sku: 'A1', price: 10, qty: 2 }, { sku: 'B2', price: 5, qty: 1 } ] },
	{ id: 4, items: [ { sku: 'C3', price: 7.5, qty: 3 } ] }
];

function totalSales(orders) {
	if (!Array.isArray(orders)) throw new TypeError('orders must be an array');

	return orders.reduce((sum, order) => {
		if (order == null) return sum;
		// prefer explicit amount/total
		const direct = typeof order.amount === 'number' ? order.amount : (typeof order.total === 'number' ? order.total : null);
		if (direct != null && !isNaN(direct)) return sum + direct;

		// otherwise compute from items
		if (Array.isArray(order.items)) {
			const itemsTotal = order.items.reduce((s, it) => {
				const price = Number(it.price) || 0;
				const qty = Number(it.qty) || 0;
				return s + price * qty;
			}, 0);
			return sum + itemsTotal;
		}

		return sum;
	}, 0);
}

// Example run
console.log('Total sales:', totalSales(Orders));
