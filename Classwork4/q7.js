"use strict";
class NotificationBase {
    recipient;
    constructor(recipient) {
        this.recipient = recipient;
    }
}
class EmailNotification extends NotificationBase {
    subject;
    constructor(recipient, subject) {
        super(recipient);
        this.subject = subject;
    }
    send(message) {
        console.log(`Email to ${this.recipient} [${this.subject}]: ${message}`);
    }
    printReceipt() {
        console.log(`Receipt: Email delivered to ${this.recipient}.`);
    }
}
const email = new EmailNotification("uae_cust@airpost.com", "Order Confirmed");
email.send("Your order #1024 has shipped.");
email.printReceipt();
