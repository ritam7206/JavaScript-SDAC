function fetchProducts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const products = [
        { id: 1, name: "Wireless Mouse", price: 2569.94, availability: "In Stock" },
        { id: 2, name: "Mechanical Keyboard", price: 8522.02, availability: "In Stock" },
        { id: 3, name: "USB-C Cable", price: 1142.62 , availability: "Out of Stock" }
      ];

      // Simulate a successful response
      resolve(products);

      // If you want to simulate an error instead:
      // reject("Failed to fetch products from server");
    }, 1500);
  });
}

fetchProducts()
  .then((products) => {
    console.log("Products fetched:", products);
  })
  .catch((error) => {
    console.error("Error:", error);
  });