const bankAccount = {
    owner: "Alex",
    balance: 150,
    withdraw(amount) {
        if (amount > this.balance) {
            throw new Error("Insufficient balance.");
        }
        this.balance -= amount;
        return this.balance;
    }
};

try {
    console.log("Remaining:", bankAccount.withdraw(100));
    console.log("Remaining:", bankAccount.withdraw(100));
} catch (err) {
    console.log("Transaction failed:", err.message);
}