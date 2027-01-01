// q5.ts
interface Payment {
  amount: number;
  processPayment(): void;
}

class CardPayment implements Payment {
  amount: number;
  cardLast4: string;

  constructor(amount: number, cardLast4: string) {
    this.amount = amount;
    this.cardLast4 = cardLast4;
  }

  processPayment(): void {
    console.log(`Paid $${this.amount} using card ending in ${this.cardLast4}.`);
  }
}

const payment = new CardPayment(120, "4242");
payment.processPayment();