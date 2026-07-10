// Provide an example of array destructuring and object destructuring in JavaScript. 

const EmployeSet = ["Dhiraj","Raj","Shayam","Rahul","Rita","Supriya"];

const Employee1 = {
    name: "Dhiraj",
    id: 12321, 
    age: 34,
    salary: 34905
};
const Employee2 = {
    name: "Raj",
    id: 32321,
    age:33,
    salary: 23290
};
const Employee3 = {
    name: "Shayam",
    id: 32324,
    age: 42,
    salary: 34239
};
const Employee4 = {
    name: "Rahul",
    id: 34427,
    age: 22,
    salary: 32360
};
const Employee5 ={
    name: "Rita",
    id: 63464,
    age:23,
    salary: 32239
};
const Employee6 = {
    name: "Supriya",
    id: 34398,
    age: 21,
    salary: 54397
};

const [Dhiraj,Raj,Shayam,Rahul,Rita,Supriya] =EmployeSet;

const {name:Employee1name, id:Employee1ID, age: Employee1age, salary:Employee1salary} = Employee1;
const {name:Employee2name, id:Employee2ID, age: Employee2age, salary:Employee2salary} = Employee2;
const {name:Employee3name, id:Employee3ID, age: Employee3age, salary:Employee3salary} = Employee3;
const {name:Employee4name, id:Employee4ID, age: Employee4age, salary:Employee4salary} = Employee4;
const {name:Employee5name, id:Employee5ID, age: Employee5age, salary:Employee5salary} = Employee5;
const {name:Employee6name, id:Employee6ID, age: Employee6age, salary:Employee6salary} = Employee6;

console.log(`Employee List:\n1. ${Dhiraj}\n2. ${Raj}\n3. ${Shayam}\n4. ${Rahul}\n5. ${Rita}\n6. ${Supriya}\n`);
console.log(`Salary Range:\n${Employee1salary}\n${Employee2salary}\n${Employee3salary}\n${Employee4salary}\n${Employee5salary}\n${Employee6salary}\n`);
