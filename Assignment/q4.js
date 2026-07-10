// Create a class named Emp with following attribute name, id, salary & displayInfo
// method provide access code for the same in JS. 

class Emp{
    name;
    id;
    salary;

    displayInfo()
    {
        console.log(`Employee Name: ${this.name}\nEmployee ID: ${this.id}\nEmployee Salary: $${this.salary}\n`);   
    }

    constructor(name,id,salary) {
        this.name=name;
        this.id=id;
        this.salary=salary;
    }
}

const emp1 = new Emp("Swayam",12973,2000)
const emp2 =new Emp("Ayush",22334,1340)
const emp3 =new Emp("Ritam", 32324, 2330)

emp1.displayInfo();
emp2.displayInfo();
emp3.displayInfo();