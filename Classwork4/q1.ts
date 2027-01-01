// q1.ts
class Emp {
  name: string;
  id: number;
  salary: number;
  address: string;

  constructor(name: string, id: number, salary: number, address: string) {
    this.name = name;
    this.id = id;
    this.salary = salary;
    this.address = address;
  }

  displayInfo(): void {
    console.log(
      `ID: ${this.id} | Name: ${this.name} | Salary: ${this.salary} | Address: ${this.address}`
    );
  }
}

const emp1 = new Emp("Aarav Sharma", 101, 55000, "Mumbai");
emp1.displayInfo();