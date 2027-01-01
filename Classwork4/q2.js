"use strict";
// q2.ts
class Counter {
    static totalInstances = 0; // static member
    instanceName; // non-static member
    constructor(instanceName) {
        this.instanceName = instanceName;
        Counter.totalInstances++;
    }
    showDetails() {
        console.log(`Instance: ${this.instanceName}, Total Instances: ${Counter.totalInstances}`);
    }
}
const c1 = new Counter("First");
const c2 = new Counter("Second");
c1.showDetails();
c2.showDetails();
