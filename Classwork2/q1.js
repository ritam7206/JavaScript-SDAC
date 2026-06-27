//Array Destructing

const arr=[12,34,66,98]
const [a1,a2,a3,a4] = arr
console.log(a1);
console.log(a4);
console.log(arr);

//Object Destructing

const object={
     person: "Tom",
     id: 46,
     salary:46000
    }
const {person,id,salary}=object
console.log(id)
console.log(salary)
console.log(object)