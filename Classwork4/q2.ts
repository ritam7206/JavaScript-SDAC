// q2.ts
class Counter {
  static totalInstances: number = 0; // static member
  instanceName: string; // non-static member

  constructor(instanceName: string) {
    this.instanceName = instanceName;
    Counter.totalInstances++;
  }

  showDetails(): void {
    console.log(
      `Instance: ${this.instanceName}, Total Instances: ${Counter.totalInstances}`
    );
  }
}

const c1 = new Counter("First");
const c2 = new Counter("Second");
c1.showDetails();
c2.showDetails();