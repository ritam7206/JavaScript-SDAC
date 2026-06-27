class Emp{
    name;
    id;
    salary;
    constructor(name,id,salary)
    {
        this.name=name;
        this.id=id;
        this.salary=salary;
    }
    displayInfo(){
        console.log(this.name+" "+this.id+" "+this.salary);
    }
}
const e=new Emp("Tom",46,47000);
e.displayInfo();