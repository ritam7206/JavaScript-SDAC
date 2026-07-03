OrderDB = [{ id: 17, customername: "John Doe", items: ["Wireless Mouse", "Mechanical Keyboard"], total: 11091.96, status: "Delivered" },
           { id: 18, customername: "Jane Smith", items: ["USB-C Cable"], total: 1142.62, status: "Pending" },
           { id: 19, customername: "Bob Johnson", items: ["Laptop Stand", "HDMI Cable"], total: 3500.00, status: "Shipped" },
           { id: 20, customername: "Alice Williams", items: ["External Hard Drive"], total: 8568.18, status: "Processing" }
          ];

async function customerOrderHistory(OrderID) {
    const order = OrderDB.find((o) => o.id === OrderID);
    if (!order) {
        throw new Error("Order not found");
    }
    return order;
}

async function display() {
    try {
        const message = await customerOrderHistory(17);
        console.log(message);
    } catch (error) {
        console.log(error);
    }
}

display();