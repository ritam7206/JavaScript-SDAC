// q7.ts
interface Printable {
  printReceipt(): void;
}

abstract class NotificationBase {
  constructor(protected recipient: string) {}

  abstract send(message: string): void;
}

class EmailNotification extends NotificationBase implements Printable {
  constructor(recipient: string, private subject: string) {
    super(recipient);
  }

  send(message: string): void {
    console.log(
      `Email to ${this.recipient} [${this.subject}]: ${message}`
    );
  }

  printReceipt(): void {
    console.log(`Receipt: Email delivered to ${this.recipient}.`);
  }
}

const email = new EmailNotification("uae_cust@airpost.com", "Order Confirmed");
email.send("Your order #1024 has shipped.");
email.printReceipt();
