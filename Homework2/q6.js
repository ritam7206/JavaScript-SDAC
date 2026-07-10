function makePayment(ticketId, amount,payerBalanceAmount,beneficaryBalanceAmount) {
    try {
        if (amount <= 0) {
            throw new Error("Amount must be greater than zero.");
        }
        if (amount<=payerBalanceAmount) {
            payerBalanceAmount -= amount;  
            beneficaryBalanceAmount +=amount; 
            console.log(`Payment of $${amount} for ticket ID ${ticketId} has been processed successfully.\nPayer Account Balance: $${payerBalanceAmount}\nBeneficary Account Balance: $${beneficaryBalanceAmount}\n`);
            }
            else{
                throw new Error("Insufficent Balance in account");
            }
    }
    catch(error){
         throw new Error("Payment Failed..."); 
    }
}

try {
    makePayment(2, 50000, 30000, 150000); // This will throw an error due to insufficient balance
} catch (error) {
    console.error(error.message);
}