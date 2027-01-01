"use strict";
class CardPayment {
    amount;
    cardLast4;
    constructor(amount, cardLast4) {
        this.amount = amount;
        this.cardLast4 = cardLast4;
    }
    processPayment() {
        console.log(`Paid $${this.amount} using card ending in ${this.cardLast4}.`);
    }
}
const payment = new CardPayment(120, "4242");
payment.processPayment();
