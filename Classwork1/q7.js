const emp=[
    {'name': "Sam",
    'salary': 18000
},
{
    'name' : "Tom",
    'salary': 23000
},
{
    'name': "Bob",
    'salary': 140000
}
]
const ob = emp.filter((emp)=>{
return emp.salary>20000
})
console.log(ob);